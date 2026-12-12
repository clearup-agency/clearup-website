/* Shared rate limiting for the contact form and the chatbot (the routes are
   src/app/api/contact/route.dyn.ts and src/app/api/chat/route.dyn.ts).

   Why: the old counters lived in each server instance's memory, so on serverless every
   instance counted on its own and the limits barely limited anything. When DATABASE_URL
   is set the counters now live in Postgres (table `rate_limits`, see src/db/rate-limit.ts
   and drizzle/0003_rate_limits.sql), shared by all instances — the same idea as the
   login_attempts lockout counters.

   Fallback, deliberately: with no DATABASE_URL (static preview / seed mode) or when the
   database query fails, the in-memory limiter passed as `fallback` decides instead
   (makeLimiter in src/lib/contact.ts / src/lib/chat-ai.ts, unchanged). Rate limiting must
   never take the site down: a database outage degrades to the old per-instance limits
   rather than rejecting (or waving through) every visitor. Fail open, with the memory
   limiter as backup.

   Windows: the day and whole-site limits are UTC calendar days, exactly as before (the
   old code cleared its counters at UTC midnight). The short per-visitor window (an hour
   for contact, a minute for chat) is anchored at the first hit in the window and resets
   whole when it expires, instead of the old sliding window where each hit aged out on
   its own — the limit and the window length are the same, it is just a touch more
   forgiving right after a burst. A rejected hit counts towards nothing: either every
   rule's counter goes up by one, or none of them does. */

/** One limit. Rules are checked in array order, so list them in the order the old code
 *  reported them (whole-site first, then per-visitor day, then the short window): the
 *  first rule that is full is the reason the visitor is turned away. */
export type RateRule<R extends string = string> = {
  reason: R;
  limit: number;
  windowMs: number;
  /** One counter for the whole site instead of one per visitor key. */
  shared?: boolean;
  /** The window is the UTC calendar day (windowMs is then 86_400_000), not anchored at the first hit. */
  calendarDay?: boolean;
};

/** One counter to bump: the store key, its limit, and the window a fresh/reset counter gets. */
export type RateEntry = { key: string; limit: number; windowStart: number; expiresAt: number };

export type RateResult<R extends string = string> = { ok: true } | { ok: false; reason: R };

/** Where the counters live. `hit` bumps every entry by one, all-or-nothing: if any entry
 *  is already at its limit (and its window has not expired) nothing is counted and that
 *  entry's key comes back. Returning null means "not available" (no database configured)
 *  and the caller falls back silently; throwing means "tried and failed" and the caller
 *  falls back after logging. */
export type RateStore = {
  hit(entries: RateEntry[], now: number): Promise<{ ok: true } | { ok: false; failedKey: string } | null>;
};

const DAY_MS = 86_400_000;

/** The counters one hit touches, in rule (precedence) order. */
export function rateEntries<R extends string>(scope: string, rules: readonly RateRule<R>[], key: string, now: number): (RateEntry & { reason: R })[] {
  return rules.map((r) => {
    // calendar-day windows start at UTC midnight whoever hits first; anchored windows
    // start at the first hit, so the candidate start is `now` and the store only adopts
    // it when the counter is new or its old window has expired
    const windowStart = r.calendarDay ? Math.floor(now / DAY_MS) * DAY_MS : now;
    return {
      reason: r.reason,
      key: `${scope}:${r.reason}:${r.shared ? 'global' : key}`,
      limit: r.limit,
      windowStart,
      expiresAt: windowStart + (r.calendarDay ? DAY_MS : r.windowMs),
    };
  });
}

/** An async limiter over `store`, with the in-memory `fallback` whenever the store is
 *  absent (no DATABASE_URL) or fails — see the file header for why it fails open. */
export function makeRateLimiter<R extends string>(o: {
  scope: string;
  rules: readonly RateRule<R>[];
  store?: RateStore | null;
  fallback: (key: string, now?: number) => RateResult<R>;
  log?: (msg: string) => void;
}): (key: string, now?: number) => Promise<RateResult<R>> {
  const log = o.log ?? ((m: string) => console.error(m));
  return async (key, now = Date.now()) => {
    if (o.store) {
      try {
        const entries = rateEntries(o.scope, o.rules, key, now);
        const r = await o.store.hit(entries, now);
        if (r) return r.ok ? { ok: true } : { ok: false, reason: entries.find((e) => e.key === r.failedKey)!.reason };
        // null: no database configured — the fallback below is the normal path, not an error
      } catch (err) {
        // fail open: a broken database must not break the form/chat; the in-memory
        // limiter still caps this instance until the database is back
        log(`[rate-limit] ${o.scope}: database counter failed, using the in-memory limiter: ${(err as Error).message ?? err}`);
      }
    }
    return o.fallback(key, now);
  };
}

/** The same counter semantics in a Map: the reference implementation the database store
 *  mirrors, and what tests run against (no real database needed). */
export class MemoryRateStore implements RateStore {
  private rows = new Map<string, { count: number; windowStart: number; expiresAt: number }>();

  async hit(entries: RateEntry[], now: number): Promise<{ ok: true } | { ok: false; failedKey: string }> {
    for (const e of entries) {
      const row = this.rows.get(e.key);
      const count = !row || row.expiresAt <= now ? 0 : row.count;
      if (count >= e.limit) return { ok: false, failedKey: e.key };
    }
    for (const e of entries) {
      const row = this.rows.get(e.key);
      if (!row || row.expiresAt <= now) this.rows.set(e.key, { count: 1, windowStart: e.windowStart, expiresAt: e.expiresAt });
      else row.count++;
    }
    if (this.rows.size > 5000) {
      // opportunistic cleanup, like the old in-memory limiter's cap: expired rows first,
      // then the oldest, so a flood of one-off keys cannot grow the map without bound
      for (const [k, row] of this.rows) if (row.expiresAt <= now) this.rows.delete(k);
      while (this.rows.size > 5000) this.rows.delete(this.rows.keys().next().value as string);
    }
    return { ok: true };
  }
}

/** The visitor key the limits count by. Behind Vercel's proxy the first x-forwarded-for
 *  entry is the visitor and any later entries are proxies, so only that first hop is
 *  trusted; x-real-ip is the next best thing, and everyone unidentifiable shares 'anon'
 *  (as before). The value is capped so a spoofed header cannot become a giant store key.
 *  Note: served without a proxy in front, x-forwarded-for is whatever the client claims —
 *  the whole-site limit still caps the damage, exactly as with the old limiter. */
export function clientIp(headers: { get(name: string): string | null }): string {
  const first = (headers.get('x-forwarded-for') ?? '').split(',')[0].trim();
  const ip = first || (headers.get('x-real-ip') ?? '').trim() || 'anon';
  return ip.replace(/\s+/g, '').slice(0, 64) || 'anon';
}
