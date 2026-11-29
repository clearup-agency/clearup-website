import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
import { patch } from '../scripts/content-nov29.mjs';
import { DEPARTMENTS } from '../src/content/departments.ts';
import { withOverride, deptRowData } from '../src/lib/dept-override.ts';

// Nov 29, 2026 — the five department pages are editable in the admin (a `departmentPage` section each)
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
mkdirSync(root + 'node_modules/.cache', { recursive: true });
const dir = mkdtempSync(root + 'node_modules/.cache/cu-dept-');
const out = path.join(dir, 'validate.mjs');
buildSync({ entryPoints: [root + 'src/admin/validate.ts'], bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent', jsx: 'automatic', external: ['server-only'] });
const { cleanSection } = await import(pathToFileURL(out).href);

const seeded = () => patch({ settings: {}, sections: [{ id: 'x', page: 'services', type: 'faqSection', hidden: false, data: {} }] }, DEPARTMENTS, deptRowData);
const flat = (rows) => rows.map((x) => ({ _type: x.type, _key: x.id, hidden: !!x.hidden, ...x.data }));

test('the script writes one admin section per department, once, and the pages look exactly as before', () => {
  const r = seeded();
  const rows = r.content.sections.filter((s) => s.type === 'departmentPage');
  assert.deepEqual(rows.map((s) => s.data.anchor), DEPARTMENTS.map((d) => d.slug));
  assert.ok(rows.every((s) => s.page === 'services' && !s.hidden));
  assert.equal(patch(r.content, DEPARTMENTS, deptRowData).changes.filter((c) => c.field.startsWith('departmentPage')).length, 0);
  for (const d of DEPARTMENTS) assert.deepEqual(withOverride(d, flat(rows)), d);
});

test('without the section helpers the script adds nothing (pages keep the bundled text)', () => {
  const r = patch({ settings: {}, sections: [] }, DEPARTMENTS, null);
  assert.equal(r.content.sections.filter((s) => s.type === 'departmentPage').length, 0);
});

test('the admin accepts the section: saving it unchanged keeps every field', () => {
  const row = seeded().content.sections.find((s) => s.type === 'departmentPage' && s.data.anchor === 'finance');
  const saved = cleanSection('departmentPage', row.data);
  const d = DEPARTMENTS.find((x) => x.slug === 'finance');
  assert.deepEqual(withOverride(d, [{ ...saved, _type: 'departmentPage', _key: row.id }]), d);
});

test('an edit in the admin shows on the page, the rest stays; hiding the section restores the bundled text', () => {
  const rows = flat(seeded().content.sections.filter((s) => s.type === 'departmentPage'));
  const i = rows.findIndex((r) => r.anchor === 'operations');
  const d = DEPARTMENTS.find((x) => x.slug === 'operations');
  const edited = structuredClone(rows);
  edited[i].summary = { _type: 'localeText', ar: 'ملخص جديد', en: 'New summary' };
  edited[i].faq = edited[i].faq.slice(1);
  edited[i].quote = { _type: 'object', text: { ar: '', en: '' }, name: { ar: '', en: '' }, role: { ar: '', en: '' }, org: { ar: '', en: '' } };
  const o = withOverride(d, edited);
  assert.equal(o.summary.en, 'New summary');
  assert.equal(o.faq.length, d.faq.length - 1);
  assert.equal(o.quote, undefined);
  assert.deepEqual(o.steps, d.steps);
  assert.deepEqual(withOverride(DEPARTMENTS[1], edited), DEPARTMENTS[1]);
  edited[i].hidden = true;
  assert.deepEqual(withOverride(d, edited), d);
  // an emptied language keeps the bundled text for that language only
  edited[i].hidden = false;
  edited[i].h1 = { _type: 'localeString', ar: 'عنوان', en: '' };
  assert.equal(withOverride(d, edited).h1.en, d.h1.en);
  assert.equal(withOverride(d, edited).h1.ar, 'عنوان');
});

test('home products band goes light once and never overrides an admin colour', async () => {
  const m = await import('../scripts/content-nov29.mjs');
  const mk = (design) => ({ settings: {}, sections: [{ id: 'p', page: 'home', type: 'productsSection', data: { design } }] });
  const a = m.patch(mk({ tone: 'dark' })).content.sections[0].data.design;
  assert.deepEqual(a, { tone: 'light', bg: '#F6F3FA' });
  const b = m.patch(mk({ tone: 'dark', bg: '#112233' })).content.sections[0].data.design;
  assert.equal(b.tone, 'dark');
});

test('department page texts (headings, buttons, fit line, closing band) are editable and an untouched row equals the bundled page', () => {
  const row = seeded().content.sections.find((s) => s.type === 'departmentPage' && s.data.anchor === 'donations');
  assert.ok(row.data.texts && row.data.texts.hFaq && row.data.texts.fit, 'seeded with every page text');
  const d = DEPARTMENTS.find((x) => x.slug === 'donations');
  const rowOf = (texts) => [{ ...cleanSection('departmentPage', { ...row.data, texts }), _type: 'departmentPage', _key: row.id }];
  assert.equal(withOverride(d, rowOf(row.data.texts)).copy, undefined);
  const changed = withOverride(d, rowOf({ ...row.data.texts, hFaq: { _type: 'localeString', ar: 'أسئلتكم عن {name}', en: '' }, fit: { _type: 'localeText', ar: '', en: '' } }));
  assert.equal(changed.copy.hFaq.ar, 'أسئلتكم عن {name}');
  assert.equal(changed.copy.fit, undefined, 'an emptied field keeps the bundled text');
});
