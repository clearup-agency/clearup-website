import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';

// Nov 29, 2026 — the five «الحلول» departments, each its own page (the GEO brief)
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
mkdirSync(root + 'node_modules/.cache', { recursive: true });
const dir = mkdtempSync(root + 'node_modules/.cache/cu-dept-');
const bundle = (entry, name) => {
  const out = path.join(dir, name);
  buildSync({ entryPoints: [root + entry], bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent', jsx: 'automatic', loader: { '.tsx': 'tsx', '.json': 'json' }, external: ['react', 'react-dom', 'next'] });
  return import(pathToFileURL(out).href);
};
const C = await bundle('src/content/departments.ts', 'content.mjs');
const D = await bundle('src/lib/departments.ts', 'lib.mjs');
const { DEPARTMENTS } = C;

test('six departments (recruitment added Dec 6, 2026), at the addresses the brief asks for, each with its full content', () => {
  assert.deepEqual(DEPARTMENTS.map((d) => d.slug), ['operations', 'finance', 'monitoring-evaluation', 'donations', 'funding-efficiency', 'recruitment']);
  assert.equal(D.deptPath('ar', DEPARTMENTS[2]), '/ar/programs/monitoring-evaluation/');
  assert.equal(D.deptPath('en', DEPARTMENTS[0]), '/en/programs/operations/');
  for (const d of DEPARTMENTS) {
    assert.equal(d.problems.length, 4, d.slug);
    assert.equal(d.steps.length, 4, d.slug);
    assert.equal(d.faq.length, 4, d.slug);
    assert.ok(d.programs.length >= 1, d.slug);
    assert.match(d.summary.ar, /كلير أب/, 'the summary names Clear Up: ' + d.slug);
    assert.match(d.updatedAt, /^\d{4}-\d{2}-\d{2}$/);
    for (const x of [d.name, d.h1, d.summary, d.before, d.after]) assert.ok(x.en && !/[؀-ۿ]/.test(x.en), d.slug + ' English: ' + x.ar);
  }
});

test('a «[…]» figure or quote is never shown nor put in the structured data', () => {
  for (const d of DEPARTMENTS) {
    assert.equal(D.shownStat(d), null, d.slug); // every figure still has a «[…]» part (operations: its source)
    assert.equal(D.shownQuote(d), null, d.slug);
    for (const lang of ['ar', 'en']) {
      const texts = [];
      JSON.stringify(D.deptJsonLd(d, lang), (k, v) => { if (typeof v === 'string') texts.push(v); return v; });
      assert.ok(!texts.some((s) => /\[[^\]]*\]/.test(s)), `${d.slug}/${lang}: no placeholder in JSON-LD`);
    }
  }
  const real = { ...DEPARTMENTS[0], stat: { value: { ar: '75%', en: '75%' }, label: { ar: 'توفير', en: 'saved' }, source: { ar: 'مؤسسة س، 2026', en: 'Org X, 2026' } } };
  assert.ok(D.shownStat(real));
});

test('FAQPage carries only the answered questions; the page still shows all four', () => {
  const ops = DEPARTMENTS[0];
  assert.deepEqual(D.schemaFaq(ops, 'ar').map((x) => x.q.ar), ['ما هي أتمتة العمليات في المؤسسات غير الربحية؟']);
  const g = D.deptJsonLd(ops, 'ar')['@graph'];
  const faq = g.find((x) => x['@type'] === 'FAQPage');
  assert.equal(faq.mainEntity.length, 1);
  assert.equal(faq.mainEntity[0].acceptedAnswer.text, ops.faq[0].a.ar, 'the schema answer is the page answer, word for word');
  // finance: no answered question yet → no FAQPage at all
  assert.ok(!D.deptJsonLd(DEPARTMENTS[1], 'ar')['@graph'].some((x) => x['@type'] === 'FAQPage'));
});

test('Service, BreadcrumbList and the site\'s Organization', () => {
  const g = D.deptJsonLd(DEPARTMENTS[0], 'ar')['@graph'];
  const svc = g.find((x) => x['@type'] === 'Service');
  assert.equal(svc.description, DEPARTMENTS[0].summary.ar);
  assert.match(svc.provider['@id'], /\/#organization$/);
  assert.equal(svc.audience.audienceType, 'المؤسسات غير الربحية');
  assert.deepEqual(svc.areaServed.map((x) => x.name), ['غزة', 'فلسطين']);
  const bc = g.find((x) => x['@type'] === 'BreadcrumbList');
  assert.deepEqual(bc.itemListElement.map((x) => x.name), ['الرئيسية', 'الخدمات', 'العمليات']); // Dec 7, 2026 review: the middle step reads «الخدمات», as in the menu
  assert.match(bc.itemListElement[1].item, /\/ar\/programs\/$/);
  assert.ok(g.some((x) => String(x['@id']).endsWith('/#organization')));
});

test('search title «[H1] | كلير أب», a ~155-character description from the summary, canonical and hreflang', () => {
  const d = DEPARTMENTS[0];
  const md = D.deptMetadata(d, 'ar', {});
  assert.equal(md.title.absolute, 'أتمتة العمليات في المؤسسات غير الربحية | كلير أب');
  assert.ok(md.description.length <= 160 && d.summary.ar.startsWith(md.description.replace(/…$/, '')));
  assert.equal(md.alternates.canonical, '/ar/programs/operations/');
  assert.deepEqual(Object.keys(md.alternates.languages), ['ar', 'en', 'x-default']);
  assert.equal(md.openGraph.title, md.title.absolute);
  assert.ok(md.openGraph.images[0].url);
  assert.equal(D.deptMetadata(d, 'en', {}).title.absolute, 'Process automation for non-profit organizations | Clear Up');
});

test('the to-fill list names every «[…]»', () => {
  const ops = D.openFields(DEPARTMENTS[0]);
  assert.ok(ops.some((x) => x.includes('[مؤسسة / مشروع / سنة]')));
  assert.ok(ops.some((x) => x.includes('[الإجابة الفعلية]')));
});
