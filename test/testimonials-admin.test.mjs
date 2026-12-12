import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
import { codeOnly, hasClass, readFamily, tagCount } from './source.mjs';

// Nov 9, 2026 (Mohamed: «بدي أضيف فيديو رابع، خامس، عاشر… وكم واحد بيظهر بالرئيسية، وأعيد ترتيبهم»): the
// testimonial videos have one admin order (drag), a «يظهر بالرئيسية» switch each and «عدد الفيديوهات بالرئيسية»
// (default 3); «أعمالنا» shows them all (up to 50) in the same order; Home links to them («شوف كل الآراء») when
// it shows fewer than there are. With nothing set, the site shows exactly what it showed before.
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
mkdirSync(root + 'node_modules/.cache', { recursive: true });
const dir = mkdtempSync(root + 'node_modules/.cache/cu-tadmin-');
const bundle = (entry, name) => {
  const out = path.join(dir, name);
  buildSync({ entryPoints: [root + entry], bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent', jsx: 'automatic', loader: { '.tsx': 'tsx' } });
  return import(pathToFileURL(out).href);
};
const read = (p) => readFileSync(root + p, 'utf8');
const T = await bundle('src/lib/testimonials.ts', 'testimonials.mjs');
const { buildView, snapshotToRaw } = await bundle('src/lib/view.ts', 'view.mjs');
const seed = JSON.parse(read('seed/content.json'));
const ls = (ar, en = '') => ({ ar, en, _type: 'localeString' });
const lt = (ar, en = '') => ({ ar, en, _type: 'localeText' });

const caseRow = (id, name, extra = {}) => ({ id, page: 'cases', type: 'caseStudy', hidden: false, data: {
  client: ls(name, name), slug: id, featured: true, problem: lt('تحدي ' + name, 'challenge'),
  videos: [{ _key: 'v' + id, _type: 'video', url: 'https://www.instagram.com/reel/' + id + '/', file: { _type: 'file', url: '/media/' + id + '.mp4' } }], ...extra } });
function snap(homeProof = {}, more = []) {
  return snapshotToRaw({ settings: seed.settings, sections: [
    { id: 'hp', page: 'home', type: 'proofSection', hidden: false, data: { title: ls('عملاؤنا يحكون'), all: ls('كل الأعمال'), ...homeProof } },
    { id: 'wp', page: 'work', type: 'proofSection', hidden: false, data: { title: ls('عملاؤنا يحكون') } },
    caseRow('c1', 'مساحات'), caseRow('c2', 'ثوب وطرحة'), caseRow('c3', 'النون'),
    // its texts still [placeholders]: a card all the same since Nov 25, 2026 (its video and its name)
    caseRow('c4', 'إعمار كلين', { problem: lt('[المشكلة]'), summary: ls('إعلان من إنتاجنا') }),
    ...more,
  ] });
}
const proofOf = (v) => v.sections.find((s) => s.type === 'proofSection');
const names = (cards) => cards.map((c) => c.client);
function shown(raw, page) {
  const v = buildView(raw, 'ar', page);
  const s = proofOf(v).data;
  const all = T.testimonialCards(v.ctx.cases, s.order);
  return page === 'home' ? T.homeCards(all, s) : all;
}

test('nothing set: Home shows the first 4 (Nov 25, 2026), «أعمالنا» all of them, in the clients order', () => {
  assert.deepEqual(names(shown(snap(), 'home')), ['مساحات', 'ثوب وطرحة', 'النون', 'إعمار كلين']);
  assert.deepEqual(names(shown(snap(), 'work')), ['مساحات', 'ثوب وطرحة', 'النون', 'إعمار كلين']);
  assert.equal(T.homeCount(undefined), 4);
  assert.equal(T.homeCount(0), 4);
  assert.equal(T.homeCount(5), 5);
});

test('a 5th and 6th video: «أعمالنا» shows all; Home keeps its first 4 until switched on; the count caps Home', () => {
  const more = [caseRow('c5', 'عميل خامس'), caseRow('c6', 'عميل سادس', { problem: lt(''), testimonial: { quote: lt('جملة قصيرة'), name: ls('سارة') } })];
  assert.deepEqual(names(shown(snap({}, more), 'work')), ['مساحات', 'ثوب وطرحة', 'النون', 'إعمار كلين', 'عميل خامس', 'عميل سادس']);
  assert.deepEqual(names(shown(snap({}, more), 'home')), ['مساحات', 'ثوب وطرحة', 'النون', 'إعمار كلين']);
  // a quote-only testimonial (video + one short line) is a card; its short line is the quote
  const six = shown(snap({}, more), 'work').find((c) => c.client === 'عميل سادس');
  assert.equal(six.short, 'جملة قصيرة');
  // switches: Home shows the switched-on ones in order, up to the count
  const on = { onHome: ['c2', 'c6'], limit: 3 };
  assert.deepEqual(names(shown(snap(on, more), 'home')), ['ثوب وطرحة', 'عميل سادس']);
  assert.deepEqual(names(shown(snap({ onHome: ['c1', 'c2', 'c3', 'c5'], limit: 3 }, more), 'home')), ['مساحات', 'ثوب وطرحة', 'النون']);
  assert.deepEqual(names(shown(snap({ onHome: ['c1', 'c2', 'c3', 'c5'], limit: 4 }, more), 'home')), ['مساحات', 'ثوب وطرحة', 'النون', 'عميل خامس']);
});

test('drag order = the order on Home and on «أعمالنا» (stored on Home\'s section, read by both)', () => {
  const raw = snap({ order: ['c3', 'c1', 'c2'] });
  assert.deepEqual(names(shown(raw, 'home')), ['النون', 'مساحات', 'ثوب وطرحة', 'إعمار كلين']);
  assert.deepEqual(names(shown(raw, 'work')), ['النون', 'مساحات', 'ثوب وطرحة', 'إعمار كلين']);
  // ids not in the order keep their place after it; a story that moved into «العملاء» keeps its case id
  assert.deepEqual(T.sortByOrder([{ ids: ['x'] }, { ids: ['y'] }, { ids: ['z', 'kcz'] }], ['kcz']).map((c) => c.ids[0]), ['z', 'x', 'y']);
});

test('«شوف كل الآراء» on Home only when there are more videos than it shows, linking to «أعمالنا»#testimonials', () => {
  const p = codeOnly(readFamily('src/components/pages/Proof', 'src/components/pages/TestimonialCard'));
  assert.match(p, /شوف كل الآراء/);
  assert.match(p, /ctx\.links\.work\s*\+\s*['"]#testimonials['"]/);
  assert.match(p, /more\s*=\s*home\s*&&\s*all\.length\s*>\s*cards\.length/);
  assert.match(p, /id\s*=\s*["']testimonials["']/);
  assert.equal(T.TESTIMONIALS_MAX, 50);
});

test('admin: the testimonials section has the videos card (drag, «يظهر بالرئيسية», «عدد الفيديوهات بالرئيسية», add)', () => {
  const m = codeOnly(readFamily('src/admin/ui/TestimonialsManager'));
  for (const s of ['عدد الفيديوهات بالرئيسية', 'يظهر بالرئيسية', 'إضافة فيديو جديد', 'useSortable', '/admin/stories/']) assert.ok(m.includes(s), s);
  // the same list as the site: built with the public buildView + testimonialCards
  assert.match(m, /buildView\(\s*snapshotToRaw\(content\)/);
  assert.match(m, /testimonialCards\(\s*view\.ctx\.cases\s*,\s*d\.order\s*\)/);
  const le = codeOnly(readFamily('src/admin/ui/LiveEditor'));
  assert.ok(tagCount(le, 'TestimonialsManager') >= 1);
  const schema = JSON.parse(read('src/admin/schema.json'));
  const f = schema.sections.find((x) => x.name === 'proofSection').fields.map((x) => x.name);
  for (const k of ['limit', 'order', 'onHome', 'allTestimonials']) assert.ok(f.includes(k), k);
  const sm = codeOnly(readFamily('src/admin/ui/StoriesManager'));
  assert.match(sm, /فيديو العميل وهو بيحكي/);
  assert.match(sm, /جملة قصيرة تظهر على الفيديو/);
});
