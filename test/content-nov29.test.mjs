import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sep } from 'node:path';
import { patch, GRANT_IDS, ACC_OFFER_ID, ACC_HIDE, GRANT } from '../scripts/content-nov29.mjs';
import { translate } from '../scripts/content-nov29-en.mjs';

// Nov 29, 2026 — «منحة العقل الذكي» as its own page under the accelerator, and the English site
const root = fileURLToPath(new URL('..', import.meta.url)).split(sep).join('/');
mkdirSync(root + 'node_modules/.cache', { recursive: true });
const dir = mkdtempSync(root + 'node_modules/.cache/cu-nov29-');
const bundle = (entry, name) => {
  const out = path.join(dir, name);
  buildSync({ entryPoints: [root + entry], bundle: true, format: 'esm', platform: 'node', outfile: out, alias: { '@': root + 'src' }, logLevel: 'silent', jsx: 'automatic', loader: { '.tsx': 'tsx', '.json': 'json' } });
  return import(pathToFileURL(out).href);
};
const { cleanSection, cleanSettings } = await bundle('src/admin/validate.ts', 'validate.mjs');
const { pagePath, hrefPage, PAGE_IDS } = await bundle('src/lib/pages.ts', 'pages.mjs');

const L = (ar, en = '') => ({ _type: 'localeString', ar, en });
const T = (ar, en = '') => ({ _type: 'localeText', ar, en });
// the live accelerator page and the links to it (Nov 29 snapshot, shortened)
const live = () => ({
  settings: {
    navLinks: [
      { _key: 'kn31', _type: 'navLink', href: '/sectors/', label: L('القطاعات', 'القطاعات'), children: [{ _key: 'x', _type: 'navChild', href: '/sectors/health/', label: L('المؤسسات الصحية', 'المؤسسات الصحية') }] },
      { _key: 'kn32', _type: 'navLink', href: '/accelerator/', label: L('المسرّعة الذكية', 'المسرّعة الذكية') },
    ],
    pageMeta: { accelerator: { title: L('المسرّعة الذكية للمؤسسات', 'المسرّعة الذكية للمؤسسات') } },
    footerNote: L('نص كتبه الأدمن', 'Text the admin wrote'),
  },
  sections: [
    { id: 'kv3offer', page: 'home', type: 'offerSection', hidden: false, data: { cta: { href: '/accelerator/#eligibility', label: L('تحقّق من أهلية مؤسستك') }, lead: T('برنامج 12 ساعة لـ 20 موظفاً من مؤسستك، يبدأ بجلستي تشخيص وينتهي بخارطة طريق مكتوبة للتحول بالذكاء الاصطناعي. المقاعد للمؤسسات التي تنطبق عليها شروط الأهلية') } },
    { id: 'kv31e', page: 'accelerator', type: 'landingHeadSection', hidden: false, data: { lead: T('نختار 5 مؤسسات أهلية وإغاثية وتنموية، ونعمل مع فريق كل منها على مشكلة حقيقية واحدة، تنتهي بخارطة طريق مكتوبة ونتيجة مقاسة قبل البرنامج وبعده. بلا رسوم، وبلا التزام بالشراء بعده'), buttons: [{ _key: 'b', href: '/accelerator/#apply', label: L('قدّم طلب مؤسستك') }] } },
    { id: 'kv31f', page: 'accelerator', type: 'cardsSection', hidden: false, data: { title: L('البرنامج يبدأ من حيث تقف، لا من الصفر') } },
    { id: 'kv31g', page: 'accelerator', type: 'cardsSection', hidden: false, data: { items: ['جلستا تشخيص مع القيادة والفريق', 'خارطة طريق مكتوبة للتحول بالذكاء الاصطناعي', 'برنامج تدريبي من 12 ساعة على مشكلة المؤسسة نفسها', 'تهيئة الأدوات ودعم بعد التطبيق', 'قياس قبل وبعد، تستخدمه المؤسسة في تقاريرها للممولين'].map((t, i) => ({ _key: 'c' + i, t: L(t) })) } },
    ...ACC_HIDE.map((id) => ({ id, page: 'accelerator', type: 'cardsSection', hidden: false, data: { title: L('هل مؤسستك مؤهلة؟') } })),
    { id: 'kv3j', page: 'services', type: 'programsSection', hidden: false, data: { items: [{ id: 'start', cta: { href: '/accelerator/#eligibility' }, includes: ['جلستا تشخيص مجانيتان', 'خارطة طريق مكتوبة للتحول', 'برنامج تدريبي من 12 ساعة لـ 20 موظفاً', 'التهيئة والدعم'].map((t) => L(t)), rows: [{ k: L('المنحة'), v: T('5 مقاعد ممولة فقط في هذه الدورة، للمؤسسات المسجلة التي عمرها سنتان فأكثر وحصلت على منحة خلال آخر سنتين') }] }] } },
  ],
});
const reorder = (v) => (Array.isArray(v) ? v.map(reorder) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).reverse().map((k) => [k, reorder(v[k])])) : v);

test('the grant is its own page under the accelerator: /<lang>/accelerator/grant/', () => {
  assert.ok(PAGE_IDS.includes('grant'));
  assert.equal(pagePath('ar', 'grant'), '/ar/accelerator/grant/');
  assert.equal(pagePath('en', 'grant'), '/en/accelerator/grant/');
  assert.equal(hrefPage('/accelerator/grant/'), 'grant');
  assert.equal(hrefPage('/accelerator/'), 'accelerator');
});

test('adds the grant page, the menu dropdown and the strip on the accelerator page; hides the old parts', () => {
  const { content: c, changes } = patch(live());
  assert.ok(changes.length > 0);
  const grant = c.sections.filter((s) => s.page === 'grant');
  assert.deepEqual(grant.map((s) => s.id), GRANT_IDS);
  // the accelerator: its strip right after the outputs, the old eligibility/criteria/stages/form hidden (not deleted)
  const acc = c.sections.filter((s) => s.page === 'accelerator').map((s) => s.id);
  assert.equal(acc[acc.indexOf('kv31g') + 1], ACC_OFFER_ID);
  for (const id of ACC_HIDE) assert.equal(c.sections.find((s) => s.id === id).hidden, true, id);
  // every link to the old anchors goes to the grant page
  const json = JSON.stringify(c);
  assert.ok(!json.includes('/accelerator/#apply') && !json.includes('/accelerator/#eligibility'));
  assert.equal(c.sections.find((s) => s.id === 'kv31e').data.buttons[0].href, GRANT + '#apply');
  // the menu
  const accLink = c.settings.navLinks.find((l) => l.href === '/accelerator/');
  assert.deepEqual(accLink.children.map((x) => x.href), ['/accelerator/', GRANT]);
  assert.equal(accLink.label.en, 'AI Accelerator');
  assert.ok(c.settings.pageMeta.grant.title.ar);
  // the programme texts follow the grant document
  assert.match(c.sections.find((s) => s.id === 'kv31g').data.items[2].t.ar, /عقل ذكي/);
  assert.match(c.sections.find((s) => s.id === 'kv3offer').data.lead.ar, /عقلاً ذكياً/);
  const start = c.sections.find((s) => s.id === 'kv3j').data.items[0];
  assert.match(start.rows[0].v.ar, /منذ سنة على الأقل/);
  assert.equal(start.includes.length, 4);
});

test('the grant page publishes the document\'s choices, not its internal notes', () => {
  const { content: c } = patch(live());
  const g = (id) => c.sections.find((s) => s.id === id).data;
  assert.deepEqual(g('k29weights').items.map((x) => x.w), [20, 20, 20, 25, 15]);
  assert.equal(g('k29elig').items.length, 5);
  assert.match(g('k29elig').items[0].t.ar, /سنة على الأقل/);
  assert.equal(g('k29hours').items.length, 5);
  const form = g('k29form');
  assert.equal(form.steps.length, 7);
  assert.equal(form.steps[0].gate, true);
  for (const f of form.steps[0].fields) assert.deepEqual(f.options.map((o) => o.ar), ['نعم', 'لا']);
  const names = form.steps.flatMap((s) => s.fields.map((f) => f.name));
  assert.equal(new Set(names).size, names.length, 'field names are unique');
  const text = JSON.stringify(c.sections.filter((s) => s.page === 'grant'));
  for (const internal of ['BANT', 'MEDDIC', 'قابلية التحويل', 'عقد مدفوع', 'خصم', 'معيار أ', 'معيار د']) assert.ok(!text.includes(internal), internal);
  // every text on the grant page has its English
  const stack = [c.sections.filter((s) => s.page === 'grant')];
  while (stack.length) {
    const v = stack.pop();
    if (Array.isArray(v)) stack.push(...v);
    else if (v && typeof v === 'object') {
      if ((v._type === 'localeString' || v._type === 'localeText') && v.ar) assert.ok(v.en && (v.en !== v.ar || !/[؀-ۿ]/.test(v.ar)), 'English for ' + v.ar);
      else stack.push(...Object.values(v));
    }
  }
});

test('the admin keeps everything the grant page and the menu hold when it saves them', () => {
  const { content: c } = patch(live());
  const strip = (v) => JSON.parse(JSON.stringify(v, (k, x) => (k === 'hidden' ? undefined : x)));
  for (const s of c.sections.filter((x) => x.page === 'grant' || x.id === ACC_OFFER_ID)) {
    assert.deepEqual(strip(cleanSection(s.type, s.data)), strip(s.data), `${s.type} ${s.id}`);
  }
  const saved = cleanSettings(c.settings);
  assert.equal(saved.navLinks.find((l) => l.href === '/accelerator/').children.length, 2);
  assert.ok(saved.pageMeta.grant?.title?.en);
});

test('fills English only where it is empty or a copy of the Arabic; keeps what the admin wrote', () => {
  const { content: c } = patch(live());
  assert.equal(c.settings.footerNote.en, 'Text the admin wrote');
  assert.equal(c.sections.find((s) => s.id === 'kv31f').data.title.en, 'The programme starts where you are, not from zero');
  assert.equal(translate('مين انتو\nشو بتعملوا'), 'who are you\nwhat do you do');
  // the English holding an older Arabic wording counts as untranslated (seen on the live home lead)
  const old = { settings: {}, sections: [{ id: 'h', page: 'home', type: 'heroSection', data: { lead: T('الذكاء الاصطناعي في نمو مؤسستك', 'نص عربي قديم') } }] };
  assert.equal(patch(old).content.sections[0].data.lead.en, 'AI in your organization’s growth');
  assert.equal(translate('نص لا نعرفه'), null);
  assert.equal(translate('Already English'), null);
});

test('idempotent: a second run (keys reordered, as Postgres returns them) changes nothing', () => {
  const once = patch(live()).content;
  const twice = patch(reorder(once));
  assert.deepEqual(twice.changes, []);
});

test('an admin who later deletes the grant strip or unhides the old parts is not overruled', () => {
  const once = patch(live()).content;
  once.sections.find((s) => s.id === 'kv31h').hidden = false;
  const again = patch(once);
  assert.equal(again.content.sections.find((s) => s.id === 'kv31h').hidden, false);
});

test('covers the repo\'s content snapshot: every Arabic text there has English', () => {
  const snap = JSON.parse(readFileSync(root + 'preview/v3-content.json', 'utf8'));
  const { missing } = patch(snap);
  assert.deepEqual(missing, []);
});
