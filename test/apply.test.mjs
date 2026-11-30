import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';

// Nov 29, 2026: the stepped forms really send and store (src/lib/apply.ts → preview_intake + Resend), the
// sitemap lists public URL slugs (not raw page ids), and «الحلول» gets its department dropdown.
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
const dir = mkdtempSync(path.join(root, '.tmp-apply-')); // inside the repo so externalized deps (next, pg) resolve
const bundle = (entry, name) => {
  const out = path.join(dir, name);
  buildSync({ entryPoints: [root + entry], bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src', 'next/cache': root + 'test/stubs/next-cache.mjs' }, external: ['next/*', 'pg', 'drizzle-orm', 'drizzle-orm/*'], logLevel: 'silent' });
  return import(pathToFileURL(out).href);
};
const A = await bundle('src/lib/apply.ts', 'apply.mjs');
const P = await bundle('src/lib/pages.ts', 'pages.mjs');
const { buildView, snapshotToRaw } = await bundle('src/lib/view.ts', 'view.mjs');
const seed = JSON.parse(readFileSync(root + 'seed/content.json', 'utf8'));

const F = (name, label, value) => ({ name, label, value });
const good = {
  form: 'apply', lang: 'ar', page: '/ar/accelerator/grant/',
  fields: [F('name', 'اسم مقدّم الطلب', 'أحمد'), F('phone', 'رقم التواصل', '+970599000000'), F('email', 'الإيميل', 'a@org.org'), F('problem', 'المشكلة', 'تقارير تأكل أسابيع')],
};

// an in-memory IntakeStore with the same promises as the Postgres one (src/lib/apply-pg.ts)
const memStore = () => {
  const rows = [];
  return {
    rows,
    async tryInsert(rec, limits, now) {
      if (rows.some((r) => r.ref === rec.ref)) return 'dup';
      const h = rows.filter((r) => r.ipHash === rec.ipHash && now - r.created < 3_600_000).length;
      const d = rows.filter((r) => r.ipHash === rec.ipHash && now - r.created < 86_400_000).length;
      const g = rows.filter((r) => now - r.created < 86_400_000).length;
      if (h >= limits.perHour || d >= limits.perDay || g >= limits.globalPerDay) return 'rate';
      rows.push({ ...rec, created: now.getTime(), emailed: false });
      return 'new';
    },
    async emailedOf(ref) { const r = rows.find((x) => x.ref === ref); return r ? r.emailed : null; },
    async markEmailed(ref, ok, error) { const r = rows.find((x) => x.ref === ref); if (r) { r.emailed = ok; r.email_error = error; } },
  };
};
const fetchOk = async () => ({ ok: true, status: 200, text: async () => '{"id":"e1"}' });
const ctx = (over = {}) => ({ ip: '1.2.3.4', env: {}, store: memStore(), log: () => {}, now: Date.now(), ...over });

test('validate: a real application passes; empty or oversized ones fail', () => {
  const c = A.validateApply(good);
  assert.equal(c.ok, true);
  assert.equal(c.value.fields.length, 4);
  assert.equal(A.validateApply({ form: 'apply', fields: [] }).ok, false);
  assert.equal(A.validateApply({ form: 'apply', fields: [F('a', 'b', '')] }).ok, false);        // nothing answered
  assert.equal(A.validateApply({ form: 'apply', fields: new Array(81).fill(F('a', 'b', 'c')) }).ok, false);
});

test('email: Arabic RTL, every answered field, reply to the applicant', () => {
  const m = A.buildApplyEmail(A.validateApply(good).value, { when: new Date('2026-11-29T10:00:00Z') });
  assert.equal(m.subject, 'طلب جديد: منحة العقل الذكي');
  assert.match(m.html, /dir="rtl"/);
  assert.match(m.html, /اسم مقدّم الطلب/);
  assert.match(m.html, /تقارير تأكل أسابيع/);
  assert.match(m.text, /\+970599000000/);
});

test('stored even when email is not configured; nothing is lost and nothing is sent', async () => {
  const c = ctx();
  const r = await A.handleApply(good, c);
  assert.equal(r.status, 200);
  assert.equal(c.store.rows.length, 1);
  assert.equal(c.store.rows[0].emailed, false);
  assert.equal(c.store.rows[0].email_error, 'not_configured');
  assert.equal(c.store.rows[0].payload.fields.length, 4); // the whole application is recoverable
});

test('configured: stored AND emailed; a Resend failure still keeps the row and marks it unsent', async () => {
  const env = { RESEND_API_KEY: 'k', CONTACT_TO: 'team@clearupagency.com' };
  const ok = ctx({ env, fetchImpl: fetchOk });
  assert.equal((await A.handleApply(good, ok)).status, 200);
  assert.equal(ok.store.rows[0].emailed, true);
  const bad = ctx({ env, fetchImpl: async () => ({ ok: false, status: 500, text: async () => 'x' }) });
  assert.equal((await A.handleApply(good, bad)).status, 200); // stored is a success on its own
  assert.equal(bad.store.rows[0].emailed, false);
  assert.equal(bad.store.rows[0].email_error, 'resend 500');
});

test('idempotent: a retry stores and emails once — even minutes later, even after a restart', async () => {
  let sends = 0;
  const send = async (url, init) => { sends++; return fetchOk(); };
  const env = { RESEND_API_KEY: 'k', CONTACT_TO: 'team@clearupagency.com' };
  const store = memStore();
  assert.equal((await A.handleApply(good, ctx({ env, store, fetchImpl: send, now: Date.now() }))).status, 200);
  assert.equal((await A.handleApply(good, ctx({ env, store, fetchImpl: send, now: Date.now() + 7 * 60_000 }))).status, 200); // 7 minutes later
  assert.equal((await A.handleApply(good, ctx({ env, store, fetchImpl: send, now: Date.now() + 9 * 60_000 }))).status, 200); // again
  assert.equal(store.rows.length, 1);
  assert.equal(sends, 1);
});

test('recovery: a stored-but-unsent application is delivered when it is retried after email is configured', async () => {
  let sends = 0;
  const send = async (url, init) => { sends++; return fetchOk(); };
  const store = memStore();
  assert.equal((await A.handleApply(good, ctx({ store, now: Date.now() }))).status, 200); // email OFF: stored, emailed=false
  assert.equal(store.rows[0].emailed, false);
  const env = { RESEND_API_KEY: 'k', CONTACT_TO: 'team@clearupagency.com' };
  assert.equal((await A.handleApply(good, ctx({ env, store, fetchImpl: send, now: Date.now() + 30 * 60_000 }))).status, 200);
  assert.equal(sends, 1); // the dup retry triggered the delivery, with the same idempotency key
  assert.equal(store.rows[0].emailed, true);
});

test('bots: honeypot or inhuman speed is dropped before storing, but told it worked', async () => {
  const c = ctx();
  assert.equal((await A.handleApply({ ...good, fax: 'spam' }, c)).status, 200);
  assert.equal((await A.handleApply({ ...good, t: 300 }, c)).status, 200);
  assert.equal(c.store.rows.length, 0);
});

test('limits: 3 per visitor per hour, counted from storage (survives restarts)', async () => {
  const c = ctx();
  for (let i = 0; i < 3; i++) assert.equal((await A.handleApply({ ...good, t: 60_000, fields: [...good.fields, F('n' + i, 'x', 'v' + i)] }, { ...c, now: Date.now() + (i + 1) * 120_000 })).status, 200);
  const r = await A.handleApply({ ...good, t: 500_000, fields: [...good.fields, F('n9', 'x', 'v9')] }, { ...c, now: Date.now() + 600_000 });
  assert.equal(r.status, 429);
  assert.equal(c.store.rows.length, 3);
});

test('a broken store refuses instead of losing the submission', async () => {
  const broken = { async tryInsert() { throw new Error('db down'); }, async emailedOf() { throw new Error('db down'); }, async markEmailed() {} };
  const r = await A.handleApply(good, ctx({ store: broken }));
  assert.equal(r.status, 503);
  assert.equal(r.body.reason, 'store_failed');
});

test('sitemap: public URL slugs, no raw page ids (the dead /ar/grant/ bug)', async () => {
  const { fetchSitemapData } = await bundle('src/lib/cms.ts', 'cms.mjs');
  const slugs = (await fetchSitemapData()).pages.map((p) => p.slug);
  assert.ok(!slugs.some((u) => u === 'grant' || /^sector-/.test(u)), 'no raw page ids: ' + slugs.join(', '));
  // the mapping the sitemap now uses: raw page id → public URL slug
  assert.equal(P.PAGE_INFO['grant'].slug, 'accelerator/grant');
  assert.equal(P.PAGE_INFO['sector-health'].slug, 'sectors/health');
  for (const id of P.PAGE_IDS) assert.ok(id === 'home' ? P.PAGE_INFO[id] && P.PAGE_INFO[id].slug === '' : P.PAGE_INFO[id]?.slug, 'every page id has a public slug: ' + id);
});

test('menu: «الحلول» gains the five department pages when the DB saved no children', () => {
  for (const lang of ['ar', 'en']) {
    const view = buildView({ settings: seed.settings, page: null, source: 'fallback' }, lang);
    const item = view.base.nav.links.find((n) => n.page === 'services');
    assert.ok(item, 'programs item exists (' + lang + ')');
    assert.equal(item.children?.length, 5, 'five departments (' + lang + ')');
    assert.ok(item.children.every((c) => c.href.startsWith(`/${lang}/programs/`)), 'department URLs (' + lang + ')');
  }
});

test('email-only (no store): success only when Resend accepts; failure or missing config is an error', async () => {
  const env = { RESEND_API_KEY: 're_x', CONTACT_TO: 'team@example.com' };
  const sent = [];
  const send = async (url, init) => { sent.push(init); return { ok: true, status: 200, text: async () => '{}' }; };
  const ok = await A.handleApply(good, { ip: '9.9.9.1', env, store: null, log: () => {}, now: Date.now(), fetchImpl: send });
  assert.equal(ok.status, 200); assert.equal(sent.length, 1);
  const bad = await A.handleApply(good, { ip: '9.9.9.2', env, store: null, log: () => {}, now: Date.now(), fetchImpl: async () => ({ ok: false, status: 500, text: async () => '' }) });
  assert.equal(bad.status, 502); assert.equal(bad.body.reason, 'send_failed');
  const none = await A.handleApply(good, { ip: '9.9.9.3', env: {}, store: null, log: () => {}, now: Date.now(), fetchImpl: send });
  assert.equal(none.status, 503); assert.equal(sent.length, 1);
});
