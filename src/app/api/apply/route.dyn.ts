import { NextResponse } from 'next/server';
import { fetchRaw } from '@/lib/cms';
import { db, isDbConfigured, schema } from '@/db/client';
import { handleApply } from '@/lib/apply';
import { pgIntakeStore } from '@/lib/apply-pg';

/* POST /api/apply — the stepped forms (the grant's «استمارة التقديم», the accelerator's): stored first in
   the preview database (src/lib/apply-pg.ts), then emailed when Resend is configured (src/lib/apply.ts).
   Without INTAKE_DATABASE_URL it is email-only: sent through Resend, success only if Resend accepted it.
   The receiving address is read from the published site settings — one small query per application sent
   (never per page view) — else env CONTACT_TO. */

export const dynamic = 'force-dynamic';

function sameSite(req: Request) {
  const o = req.headers.get('origin');
  if (!o) return true;
  try { return new URL(o).host === (req.headers.get('x-forwarded-host') ?? req.headers.get('host')); } catch { return false; }
}

async function receivingAddress(): Promise<string | undefined> {
  const pick = (data: unknown) => {
    const v = (data as Record<string, unknown> | null | undefined)?.contactTo;
    return typeof v === 'string' ? v : undefined;
  };
  if (isDbConfigured()) {
    try {
      const rows = await db().select({ data: schema.siteSettings.data }).from(schema.siteSettings).limit(1);
      return pick(rows[0]?.data);
    } catch (err) {
      console.error('[apply] could not read site settings from the database:', (err as Error).message);
    }
  }
  try { return pick((await fetchRaw()).settings); } catch { return undefined; }
}

export async function POST(req: Request) {
  const headers = { 'cache-control': 'no-store' };
  if (!sameSite(req)) return NextResponse.json({ ok: false, reason: 'forbidden' }, { status: 403, headers });
  const len = Number(req.headers.get('content-length') ?? 0);
  if (len > 40_000) return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 413, headers });
  const body = await req.json().catch(() => null);
  // With the dedicated intake database (INTAKE_DATABASE_URL) every application is stored first. Without it the
  // route runs email-only: success is returned only when Resend accepted the email (see src/lib/apply.ts).
  const store = (process.env.INTAKE_DATABASE_URL ?? '').trim() ? pgIntakeStore() : null;
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'anon';
  const contactTo = await receivingAddress();
  const r = await handleApply(body, { ip, env: process.env, contactTo, store });
  return NextResponse.json(r.body, { status: r.status, headers });
}
