import 'server-only';
import { sql } from 'drizzle-orm';
import { db, isDbConfigured } from './client';
import type { RateEntry, RateStore } from '@/lib/rate-limit';

/* The Postgres side of src/lib/rate-limit.ts: one row per counter in `rate_limits`
   (drizzle/0003_rate_limits.sql), bumped with a single atomic INSERT … ON CONFLICT
   DO UPDATE per counter, all counters of one hit inside one transaction.

   Race safety: the conditional upsert only increments when the window has expired
   (reset to 1, new window) or the count is still under the limit; when neither holds
   it updates nothing and returns no row, which is how "limit reached" is detected.
   Concurrent hits on the same key serialise on the row lock the upsert takes, and the
   WHERE is re-checked against the newest row version, so two instances cannot both
   squeeze past the limit. If any counter is full the transaction rolls back, so a
   rejected hit counts towards nothing — the same semantics as the in-memory limiter.
   Every hit locks its counters in the same order (whole-site, day, short window), so
   concurrent transactions cannot deadlock each other. */

async function bump(tx: { execute: (q: ReturnType<typeof sql>) => Promise<{ rows: unknown[] }> }, e: RateEntry, now: number): Promise<boolean> {
  const at = new Date(now);
  const r = await tx.execute(sql`
    INSERT INTO "rate_limits" ("key", "count", "window_start", "expires_at")
    SELECT ${e.key}, 1, ${new Date(e.windowStart)}::timestamptz, ${new Date(e.expiresAt)}::timestamptz
    WHERE ${e.limit} > 0
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "rate_limits"."expires_at" <= ${at}::timestamptz THEN 1 ELSE "rate_limits"."count" + 1 END,
      "window_start" = CASE WHEN "rate_limits"."expires_at" <= ${at}::timestamptz THEN EXCLUDED."window_start" ELSE "rate_limits"."window_start" END,
      "expires_at" = CASE WHEN "rate_limits"."expires_at" <= ${at}::timestamptz THEN EXCLUDED."expires_at" ELSE "rate_limits"."expires_at" END
    WHERE "rate_limits"."expires_at" <= ${at}::timestamptz OR "rate_limits"."count" < ${e.limit}
    RETURNING "count"`);
  return r.rows.length > 0;
}

/** Thrown inside the transaction to roll back the counters already bumped when a later
 *  one turns out to be full; caught below and turned into the "limit reached" answer. */
class LimitReached extends Error {
  constructor(readonly failedKey: string) { super('rate limit reached'); }
}

/** The database store, or one that reports itself unavailable (null) while DATABASE_URL
 *  is absent — checked per hit, so static preview / seed mode keeps using the in-memory
 *  limiter exactly as before. A configured-but-failing database throws, and
 *  makeRateLimiter fails open to the in-memory limiter (see src/lib/rate-limit.ts). */
export function dbRateStore(): RateStore {
  return {
    async hit(entries, now) {
      if (!isDbConfigured()) return null;
      try {
        await db().transaction(async (tx) => {
          // counting must never stall the form/chat: if the database (or a lock queue on
          // the shared whole-site counter) takes over 2 s, give up and fail open
          await tx.execute(sql`SET LOCAL statement_timeout = '2s'`);
          for (const e of entries) {
            if (!(await bump(tx, e, now))) throw new LimitReached(e.key);
          }
        });
      } catch (err) {
        if (err instanceof LimitReached) return { ok: false, failedKey: err.failedKey };
        throw err;
      }
      // opportunistic cleanup (~1 hit in 100, after the hit is safely counted): rows
      // whose window ended over a day ago belong to visitors who never came back —
      // expired rows that do get hit again are reset in place by the upsert above.
      // Fire-and-forget: a failed cleanup must never fail the request.
      if (Math.random() < 0.01) {
        db().execute(sql`DELETE FROM "rate_limits" WHERE "expires_at" <= ${new Date(now - 86_400_000)}::timestamptz`)
          .catch((err) => console.error('[rate-limit] cleanup failed:', (err as Error).message ?? err));
      }
      return { ok: true };
    },
  };
}
