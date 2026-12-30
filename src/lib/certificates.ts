import 'server-only';
import crypto from 'node:crypto';
import { desc, eq, ilike, or } from 'drizzle-orm';
import { db, isDbConfigured, schema } from '@/db/client';
import { CODE_ALPHABET, normalizeCertificateCode } from './certificate-code';

/* Training certificates (table `certificates`): the admin issues them, /verify/<code> shows them.
   Only what the public page shows is stored — name, course, cohort, hours, trainer, issue date. */

export type Certificate = {
  id: number;
  code: string;
  studentName: string;
  courseName: string;
  cohort: string | null;
  hours: number | null;
  trainerName: string | null;
  issuedAt: string; // YYYY-MM-DD
  status: 'active' | 'revoked';
  createdAt: Date;
};

const row = (r: typeof schema.certificates.$inferSelect): Certificate => ({
  ...r,
  status: r.status === 'revoked' ? 'revoked' : 'active',
});

/** A fresh, unguessable code for the issue year: CLR-2026-4F8K-2Q7M (8 chars ≈ 39 bits). */
export function generateCertificateCode(year = new Date().getFullYear()): string {
  const pick = () => CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
  const block = () => Array.from({ length: 4 }, pick).join('');
  return `CLR-${year}-${block()}-${block()}`;
}

/** The public lookup, three answers kept apart: found / no such certificate / technical
 *  failure (database not set up or unreachable). The page must never show a database
 *  outage as «لم نجد شهادة بهذا الرقم». A revoked certificate answers not-found — its
 *  data is never shown again. A malformed code is a failed attempt: not-found. */
export type CertificateLookup =
  | { status: 'found'; cert: Certificate }
  | { status: 'not-found' }
  | { status: 'error' };

export async function lookupCertificate(rawCode: string): Promise<CertificateLookup> {
  const code = normalizeCertificateCode(rawCode);
  if (!code) return { status: 'not-found' };
  if (!isDbConfigured()) return { status: 'error' };
  try {
    const [r] = await db().select().from(schema.certificates).where(eq(schema.certificates.code, code)).limit(1);
    if (!r || r.status !== 'active') return { status: 'not-found' };
    return { status: 'found', cert: row(r) };
  } catch (err) {
    console.warn('[certificates] lookup failed:', (err as Error).message);
    return { status: 'error' };
  }
}

/* Guessing guard for /verify: a code is hard to guess, and hammering is slowed per visitor.
   In-memory on purpose (one server instance answers the page); a restart only resets the count. */
const hits = new Map<string, { n: number; resetAt: number }>();
export function verifyRateLimited(ip: string, now = Date.now()): boolean {
  const WINDOW = 60_000;
  const MAX = 30;
  const h = hits.get(ip);
  if (!h || h.resetAt <= now) {
    hits.set(ip, { n: 1, resetAt: now + WINDOW });
    if (hits.size > 5000) for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
    return false;
  }
  h.n += 1;
  return h.n > MAX;
}

// ——— admin ———

export type CertificateInput = {
  studentName: string;
  courseName: string;
  cohort?: string;
  hours?: number | null;
  trainerName?: string;
  issuedAt: string; // YYYY-MM-DD
};

const clean = (v: unknown, max: number) => String(v ?? '').trim().replace(/\s+/g, ' ').slice(0, max);

/** Field-by-field cleaning of what the admin typed; throws an Arabic message on the first problem. */
export function cleanCertificateInput(input: Record<string, unknown>): Required<CertificateInput> {
  const studentName = clean(input.studentName, 120);
  const courseName = clean(input.courseName, 160);
  const cohort = clean(input.cohort, 60);
  const trainerName = clean(input.trainerName, 120);
  const issuedAt = clean(input.issuedAt, 10);
  const hoursRaw = input.hours === '' || input.hours == null ? null : Number(input.hours);
  if (studentName.length < 2) throw new Error('اكتب اسم الطالب كما سيظهر على الشهادة.');
  if (courseName.length < 2) throw new Error('اكتب اسم الدورة.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(issuedAt) || Number.isNaN(Date.parse(issuedAt))) throw new Error('اختر تاريخ إصدار صحيحاً.');
  if (hoursRaw !== null && (!Number.isInteger(hoursRaw) || hoursRaw < 1 || hoursRaw > 10000)) throw new Error('عدد الساعات يجب أن يكون رقماً صحيحاً.');
  return { studentName, courseName, cohort, hours: hoursRaw, trainerName, issuedAt };
}

/** Issue a certificate: a new code, retried on the (rare) collision with an existing one. */
export async function createCertificate(input: Required<CertificateInput>): Promise<Certificate> {
  const year = Number(input.issuedAt.slice(0, 4)) || new Date().getFullYear();
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generateCertificateCode(year);
    const [r] = await db().insert(schema.certificates).values({
      code,
      studentName: input.studentName,
      courseName: input.courseName,
      cohort: input.cohort || null,
      hours: input.hours,
      trainerName: input.trainerName || null,
      issuedAt: input.issuedAt,
      status: 'active',
    }).onConflictDoNothing({ target: schema.certificates.code }).returning();
    if (r) return row(r);
  }
  throw new Error('تعذّر توليد رقم شهادة جديد، حاول مرة أخرى.');
}

/** Newest first; `q` searches the student name and the code. */
export async function listCertificates(q = ''): Promise<Certificate[]> {
  const query = clean(q, 80);
  const base = db().select().from(schema.certificates);
  const rows = query
    ? await base.where(or(ilike(schema.certificates.studentName, `%${query}%`), ilike(schema.certificates.code, `%${query.toUpperCase()}%`)))
      .orderBy(desc(schema.certificates.id)).limit(200)
    : await base.orderBy(desc(schema.certificates.id)).limit(200);
  return rows.map(row);
}

/** One certificate by id (the admin's QR button), revoked or not. */
export async function getCertificateById(id: number): Promise<Certificate | null> {
  const [r] = await db().select().from(schema.certificates).where(eq(schema.certificates.id, id)).limit(1);
  return r ? row(r) : null;
}

/** Revoke (the public page stops showing it) or bring it back. */
export async function setCertificateStatus(id: number, status: 'active' | 'revoked'): Promise<boolean> {
  const r = await db().update(schema.certificates)
    .set({ status, updatedAt: new Date() })
    .where(eq(schema.certificates.id, id))
    .returning({ id: schema.certificates.id });
  return r.length > 0;
}
