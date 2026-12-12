import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
// The shared (database-backed) rate limiter: window maths, limit enforcement and precedence,
// the in-memory store that mirrors the Postgres one, and the fallback when there is no
// database or it fails. No real database: the store is faked / in-memory.
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/'); // not URL.pathname: that is /D:/... on Windows
const out = path.join(mkdtempSync(path.join(tmpdir(), 'cu-rate-')), 'rate.mjs');
buildSync({
  stdin: {
    contents: "export * from './src/lib/rate-limit.ts'; export { makeLimiter as contactLimiter } from './src/lib/contact.ts'; export { makeLimiter as chatLimiter } from './src/lib/chat-ai.ts';",
    resolveDir: root, loader: 'ts',
  },
  bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent',
});
const R = await import(pathToFileURL(out).href);

const T0 = Date.parse('2026-11-01T18:00:00Z');
const DAY = 86_400_000;
// the exact rules the routes pass (contact: 5/hour, 10/day, 90/day site-wide)
const contactRules = (global = 90) => [
  { reason: 'global', limit: global, windowMs: DAY, shared: true, calendarDay: true },
  { reason: 'day', limit: 10, windowMs: DAY, calendarDay: true },
  { reason: 'hour', limit: 5, windowMs: 3_600_000 },
];
const never = () => { throw new Error('fallback must not be called'); };

test('entries: store keys, calendar-day windows at UTC midnight, anchored short window, precedence order', () => {
  const e = R.rateEntries('contact', contactRules(), '1.2.3.4', T0);
  assert.deepEqual(e.map((x) => x.key), ['contact:global:global', 'contact:day:1.2.3.4', 'contact:hour:1.2.3.4']);
  assert.deepEqual(e.map((x) => x.limit), [90, 10, 5]);
  const midnight = Date.parse('2026-11-01T00:00:00Z');
  assert.equal(e[0].windowStart, midnight); assert.equal(e[0].expiresAt, midnight + DAY);
  assert.equal(e[1].windowStart, midnight); assert.equal(e[1].expiresAt, midnight + DAY);
  assert.equal(e[2].windowStart, T0); assert.equal(e[2].expiresAt, T0 + 3_600_000);
});

test('contact limits over the shared store: 5 an hour, 10 a day, site ceiling, other visitors unaffected', async () => {
  const lim = R.makeRateLimiter({ scope: 'contact', rules: contactRules(12), store: new R.MemoryRateStore(), fallback: never });
  for (let i = 0; i < 5; i++) assert.equal((await lim('a', T0 + i)).ok, true);
  assert.deepEqual(await lim('a', T0 + 10), { ok: false, reason: 'hour' });
  assert.equal((await lim('b', T0 + 10)).ok, true);
  // the hour window resets whole an hour after its first hit
  for (let i = 0; i < 5; i++) assert.equal((await lim('a', T0 + 3_600_001 + i)).ok, true);
  assert.deepEqual(await lim('a', T0 + 7_300_000), { ok: false, reason: 'day' }); // day is reported before hour
  assert.equal((await lim('c', T0 + 7_300_000)).ok, true);
  assert.deepEqual(await lim('d', T0 + 7_300_001), { ok: false, reason: 'global' }); // 12 counted today
  assert.deepEqual(await lim('a', T0 + 7_300_002), { ok: false, reason: 'global' }); // global wins over day/hour
  // rejected hits counted towards nothing: the ceiling is still exactly the 12 accepted
  assert.equal((await lim('d', Date.parse('2026-11-02T00:00:01Z'))).ok, true); // a new UTC day resets day + global
});

test('day windows reset at UTC midnight, not 24 hours after the first hit', async () => {
  const lim = R.makeRateLimiter({ scope: 'contact', rules: contactRules(2), store: new R.MemoryRateStore(), fallback: never });
  const late = Date.parse('2026-11-01T23:59:00Z');
  assert.equal((await lim('a', late)).ok, true);
  assert.equal((await lim('b', late)).ok, true);
  assert.deepEqual(await lim('c', late + 30_000), { ok: false, reason: 'global' });
  assert.equal((await lim('c', late + 61_000)).ok, true); // 00:00:01 next day, a minute later
});

test('chat limits over the shared store: 10 a minute, then the minute window resets', async () => {
  const rules = [
    { reason: 'global', limit: 1500, windowMs: DAY, shared: true, calendarDay: true },
    { reason: 'day', limit: 100, windowMs: DAY, calendarDay: true },
    { reason: 'minute', limit: 10, windowMs: 60_000 },
  ];
  const lim = R.makeRateLimiter({ scope: 'chat', rules, store: new R.MemoryRateStore(), fallback: never });
  for (let i = 0; i < 10; i++) assert.equal((await lim('a', T0 + i)).ok, true);
  assert.deepEqual(await lim('a', T0 + 20), { ok: false, reason: 'minute' });
  assert.equal((await lim('b', T0 + 20)).ok, true);
  assert.equal((await lim('a', T0 + 60_001)).ok, true); // window anchored at the first hit has expired
});

test('a rejected hit bumps no counter at all (all-or-nothing)', async () => {
  const store = new R.MemoryRateStore();
  const lim = R.makeRateLimiter({ scope: 'contact', rules: contactRules(6), store, fallback: never });
  for (let i = 0; i < 5; i++) await lim('a', T0 + i); // global = 5, a/hour = 5
  assert.deepEqual(await lim('a', T0 + 10), { ok: false, reason: 'hour' }); // must not consume the last global slot
  assert.equal((await lim('b', T0 + 11)).ok, true); // global reaches 6 here, not before
  assert.deepEqual(await lim('c', T0 + 12), { ok: false, reason: 'global' });
});

test('no store (no DATABASE_URL): the in-memory fallback decides, exactly as before', async () => {
  const lim = R.makeRateLimiter({ scope: 'contact', rules: contactRules(), store: null, fallback: R.contactLimiter(5, 10, 90) });
  for (let i = 0; i < 5; i++) assert.equal((await lim('a', T0 + i)).ok, true);
  assert.deepEqual(await lim('a', T0 + 10), { ok: false, reason: 'hour' });
  const chat = R.makeRateLimiter({ scope: 'chat', rules: [], store: undefined, fallback: R.chatLimiter(2, 100, 1500) });
  assert.equal((await chat('a', T0)).ok, true);
  assert.equal((await chat('a', T0 + 1)).ok, true);
  assert.deepEqual(await chat('a', T0 + 2), { ok: false, reason: 'minute' });
});

test('store unavailable (null) falls back silently; store failure fails open to the fallback and logs', async () => {
  const logs = [];
  let calls = 0;
  const fallback = () => { calls++; return { ok: true }; };
  const unavailable = R.makeRateLimiter({ scope: 'contact', rules: contactRules(), store: { hit: async () => null }, fallback, log: (m) => logs.push(m) });
  assert.deepEqual(await unavailable('a', T0), { ok: true });
  assert.equal(calls, 1); assert.deepEqual(logs, []); // no database is the normal preview path, not an error

  const broken = R.makeRateLimiter({
    scope: 'contact', rules: contactRules(),
    store: { hit: async () => { throw new Error('connection refused'); } },
    fallback: R.contactLimiter(1, 10, 90), log: (m) => logs.push(m),
  });
  assert.equal((await broken('a', T0)).ok, true); // fail open: the visitor is not turned away…
  assert.deepEqual(await broken('a', T0 + 1), { ok: false, reason: 'hour' }); // …but the memory limiter still caps this instance
  assert.equal(logs.length, 2);
  assert.match(logs[0], /\[rate-limit\] contact:.*connection refused/);
});

test('a limit reached in the store is authoritative: the fallback is not consulted', async () => {
  const lim = R.makeRateLimiter({
    scope: 'contact', rules: contactRules(),
    store: { hit: async (entries) => ({ ok: false, failedKey: entries[2].key }) },
    fallback: never,
  });
  assert.deepEqual(await lim('a', T0), { ok: false, reason: 'hour' });
});

test('clientIp: first x-forwarded-for hop only, then x-real-ip, then anon; capped and space-free', () => {
  const h = (m) => ({ get: (n) => m[n] ?? null });
  assert.equal(R.clientIp(h({ 'x-forwarded-for': '1.2.3.4, 10.0.0.1, 10.0.0.2' })), '1.2.3.4');
  assert.equal(R.clientIp(h({ 'x-forwarded-for': '  1.2.3.4 ' })), '1.2.3.4');
  assert.equal(R.clientIp(h({ 'x-forwarded-for': '', 'x-real-ip': '5.6.7.8' })), '5.6.7.8');
  assert.equal(R.clientIp(h({ 'x-forwarded-for': ', 10.0.0.1', 'x-real-ip': '5.6.7.8' })), '5.6.7.8');
  assert.equal(R.clientIp(h({})), 'anon');
  assert.equal(R.clientIp(h({ 'x-forwarded-for': 'x'.repeat(200) })).length, 64);
});
