/* Postgres storage behind the stepped-form intake (src/lib/apply.ts): one row per submission in a
   preview_intake table in a DEDICATED intake database (env INTAKE_DATABASE_URL) - never the website's
   content database (DATABASE_URL is not read here at all). The table is created lazily on first use
   (no migration step needed), rows are kept 30 days and then deleted. Logs never carry the payload;
   the row does, so a stored-but-unsent application can still be recovered (emailed = false,
   email_error says why). */

import { sql } from 'drizzle-orm';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import type { IntakeRecord, IntakeStore } from './apply';

const RETENTION_DAYS = 30;

/* Fail closed: the intake table is created and used ONLY through the dedicated intake connection -
   INTAKE_DATABASE_URL must be set AND its host must equal INTAKE_DB_HOST (the verified endpoint of the
   isolated intake database, e.g. ep-....neon.tech). Without both, every store call throws, the route
   answers 503, and no DDL or write can ever reach a database this code was not pointed at on purpose
   (the website content database included). */
const g = globalThis as unknown as { __clearupIntakeDb?: NodePgDatabase; __clearupIntakePool?: Pool };

function pinnedDb(): NodePgDatabase {
  const url = (process.env.INTAKE_DATABASE_URL ?? '').trim();
  let host = '';
  try { host = new URL(url).host; } catch { host = ''; }
  const want = (process.env.INTAKE_DB_HOST ?? '').trim();
  if (!url || !want || !host || host !== want) throw new Error('intake store not pinned (INTAKE_DATABASE_URL/INTAKE_DB_HOST)');
  if (!g.__clearupIntakeDb) {
    g.__clearupIntakePool = new Pool({
      connectionString: url,
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 15_000, // Neon free tier wakes from sleep in ~1 s
      ssl: /sslmode=disable/.test(url) ? undefined : { rejectUnauthorized: true },
    });
    g.__clearupIntakeDb = drizzle(g.__clearupIntakePool);
  }
  return g.__clearupIntakeDb;
}

let ready: Promise<void> | null = null;

/** The table and its lookup index, created once per server instance (IF NOT EXISTS — safe to repeat). */
function ensureTable(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await pinnedDb().execute(sql`CREATE TABLE IF NOT EXISTS preview_intake (
        id bigserial PRIMARY KEY,
        ref text NOT NULL UNIQUE,
        form text NOT NULL,
        lang text NOT NULL,
        page text,
        payload jsonb NOT NULL,
        ip_hash text NOT NULL,
        emailed boolean NOT NULL DEFAULT false,
        email_error text,
        created_at timestamptz NOT NULL DEFAULT now()
      )`);
      await pinnedDb().execute(sql`CREATE INDEX IF NOT EXISTS preview_intake_ip_created ON preview_intake (ip_hash, created_at)`);
    })().catch((err) => { ready = null; throw err; });
  }
  return ready;
}

type Raw = { rows?: Record<string, unknown>[] };
const rowsOf = (r: unknown): Record<string, unknown>[] => (Array.isArray(r) ? r : ((r as Raw).rows ?? [])) as Record<string, unknown>[];

export function pgIntakeStore(): IntakeStore {
  return {
    async tryInsert(rec, limits, now) {
      await ensureTable();
      const cutHour = new Date(now.getTime() - 3_600_000);
      const cutDay = new Date(now.getTime() - 86_400_000);
      return pinnedDb().transaction(async (tx) => {
        // one advisory lock per deployment: the count and the insert below are one locked unit, so two
        // concurrent submissions can never both pass the limit check
        await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext('preview_intake_rate'))`);
        const c = rowsOf(await tx.execute(sql`SELECT
          count(*) FILTER (WHERE ip_hash = ${rec.ipHash} AND created_at >= ${cutHour})::int AS h,
          count(*) FILTER (WHERE ip_hash = ${rec.ipHash} AND created_at >= ${cutDay})::int AS d,
          count(*) FILTER (WHERE created_at >= ${cutDay})::int AS g
          FROM preview_intake`))[0] ?? {};
        if (Number(c.h ?? 0) >= limits.perHour || Number(c.d ?? 0) >= limits.perDay || Number(c.g ?? 0) >= limits.globalPerDay) return 'rate' as const;
        const r = await tx.execute(sql`INSERT INTO preview_intake (ref, form, lang, page, payload, ip_hash)
          VALUES (${rec.ref}, ${rec.form}, ${rec.lang}, ${rec.page ?? null}, ${JSON.stringify(rec.payload)}::jsonb, ${rec.ipHash})
          ON CONFLICT (ref) DO NOTHING RETURNING id`);
        if (!rowsOf(r).length) return 'dup' as const;
        return 'new' as const;
      }).then((res) => {
        if (res === 'new') {
          // retention: preview-only storage, kept 30 days (best effort — a failed sweep retries next time)
          void pinnedDb().execute(sql`DELETE FROM preview_intake WHERE created_at < now() - make_interval(days => ${RETENTION_DAYS})`).catch(() => {});
        }
        return res;
      });
    },
    async emailedOf(ref) {
      await ensureTable();
      const r = rowsOf(await pinnedDb().execute(sql`SELECT emailed FROM preview_intake WHERE ref = ${ref}`));
      return r.length ? Boolean(r[0].emailed) : null;
    },
    async markEmailed(ref, ok, error) {
      await ensureTable();
      await pinnedDb().execute(sql`UPDATE preview_intake SET emailed = ${ok}, email_error = ${error ?? null} WHERE ref = ${ref}`);
    },
  };
}
