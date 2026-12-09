// Dec 6, 2026 content: the agreed changes to the site (Mohamed's message + the content files), as one transform of
// the site's sections and settings. Run on a snapshot (the shape CONTENT_SNAPSHOT reads: { sections, settings }):
//   node scripts/content-dec06.mjs in.json out.json
// It is idempotent: re-running it on its own output changes nothing (new sections are upserted by id, edits are
// keyed by _key or text). Nothing is deleted: the old grant page's sections are hidden.
import fs from 'node:fs';
import { L, T, card, btn, sec, row } from './content-dec06/lib.mjs';
import * as ai from './content-dec06/ai.mjs';
import * as digital from './content-dec06/digital.mjs';
import * as innovation from './content-dec06/innovation.mjs';
import * as training from './content-dec06/training.mjs';
import * as grants from './content-dec06/grants.mjs';
import * as commercial from './content-dec06/commercial.mjs';

const SERVICES = [
  ['svc-ai', '/programs/ai-transformation/', 'التحول بالذكاء الاصطناعي', 'AI transformation',
    'ستة حلول تنقل أقسام مؤسستك من العمل اليدوي إلى نظام يعمل بالذكاء الاصطناعي: العمليات، المالية، المراقبة والتقييم، جذب التبرعات، كفاءة التمويل، التوظيف',
    'Six solutions that move your organization’s departments from manual work to a system run with AI: operations, finance, monitoring & evaluation, fundraising, funding efficiency, recruitment'],
  ['svc-digital', '/programs/digital-presence/', 'التواجد الرقمي', 'Digital presence',
    'هوية وحضور رقمي ومحتوى يحوّل عملك إلى قصص يراها الممول والعميل، وحملات تُقاس نتائجها',
    'An identity, a digital presence and content that turn your work into stories funders and customers see, with campaigns whose results are measured'],
  ['svc-training', '/programs/training/', 'التدريب وبناء القدرات', 'Training & capacity building',
    'برامج للأفراد والفرق والمؤسسات: الذكاء الاصطناعي، والتسويق، وريادة الأعمال، من الفكرة حتى التطبيق في العمل',
    'Programmes for individuals, teams and organizations: AI, marketing and entrepreneurship, from the idea to applying it at work'],
  ['svc-innovation', '/programs/innovation-department/', 'بناء وإدارة قسم الابتكار', 'Building & running an innovation department',
    'نبني داخل مؤسستك قسماً يختبر الأفكار الجديدة بسرعة وبكلفة صغيرة، قبل أن تصرف عليها',
    'We build a department inside your organization that tests new ideas quickly and cheaply, before you spend on them'],
];

const ld = (ar, en) => ({ _type: 'localeString', ar, en });

// ——— text replacements across the (visible) existing sections: the counts that changed ———
const REPL = [
  ['في خمسة أقسام', 'في ستة أقسام'], ['across five departments', 'across six departments'],
  ['خمسة أقسام نحوّلها', 'ستة أقسام نحوّلها'], ['Five departments we transform', 'Six departments we transform'],
  ['الأقسام الخمسة نفسها في كل قطاع', 'الأقسام الستة نفسها في كل قطاع'], ['The same five departments in every sector', 'The same six departments in every sector'],
  ['الأقسام الخمسة', 'الأقسام الستة'], ['The five departments', 'The six departments'],
  ['البرامج التسعة', 'البرامج العشرة'], ['the nine programmes', 'the ten programmes'],
  ['تسعة برامج', 'عشرة برامج'], ['nine programmes', 'ten programmes'],
];
const REPL_IDS = new Set(['kac3478d69a', 'kv3i', 'kv3o', 'kv3s', 'kv3y', 'kv314', 'kv31a', 'kv3packages', 'kv3h', 'kv3j']);
function replaceDeep(v) {
  if (typeof v === 'string') return REPL.reduce((s, [a, b]) => s.split(a).join(b), v);
  if (Array.isArray(v)) return v.map(replaceDeep);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, replaceDeep(x)]));
  return v;
}

// ——— the recruitment department, as each existing block stores a department ———
const RECRUIT_D = T('الشخص المناسب أسرع، بقرار توظيف تستطيع الدفاع عنه', 'The right person, faster, with a hiring decision you can defend');
const recruitCard = () => ({ _key: 'kd6recruit', _type: 'card', t: ld('التوظيف', 'Recruitment'), d: RECRUIT_D, cta: ld('التفاصيل', 'Details'), href: '/programs/recruitment/' });
const recruitTab = () => ({
  _key: 'kd6recruittab', _type: 'dept', name: ld('التوظيف', 'Recruitment'),
  before: T('مئات الطلبات تُقرأ يدوياً، ومقابلات بلا معايير موحّدة، وشهور حتى يُملأ الشاغر', 'Hundreds of applications read by hand, interviews without shared criteria, and months to fill a role'),
  after: T('فرز أولي بمعايير معلنة خلال أيام، ومقابلات موحّدة وموثّقة، وموظف جديد يبدأ بخطة واضحة', 'A first screening against published criteria within days, consistent documented interviews, and a new hire who starts with a clear plan'),
  programs: [{ _key: 'kd6recruitprog', _type: 'localeString', ar: 'التوظيف الذكي والموارد البشرية', en: 'Smart recruitment & HR' }],
});
const recruitProgram = () => ({
  _key: 'kd6recruitprogram', _type: 'program',
  d: ld('التوظيف', 'Recruitment'),
  t: ld('التوظيف الذكي والموارد البشرية', 'Smart recruitment & HR'),
  promise: T('الشخص المناسب أسرع، بقرار تستطيع الدفاع عنه', 'The right person, faster, with a decision you can defend'),
  ai: T('يفرز الطلبات على معايير تضعونها أنتم، ويقترح قائمة قصيرة مع سبب كل ترشيح، وينظّم المقابلات ونماذج التقييم. القرار يبقى للجنة التوظيف', 'It screens applications against criteria you set, suggests a shortlist with the reason for each pick, and organizes interviews and scoring forms. The decision stays with the hiring panel'),
  includes: [
    ['وصف وظيفي ومعايير تقييم بأوزان معلنة', 'A job description and scoring criteria with published weights'],
    ['فرز أولي مؤتمت وقائمة قصيرة مبرّرة', 'Automated first screening and a justified shortlist'],
    ['خطة أول 30 يوماً للموظف الجديد', 'A first-30-days plan for the new hire'],
  ].map(([ar, en], i) => ({ _key: 'kd6rpi' + i, _type: 'localeString', ar, en })),
  impact: [
    ['شواغر تُملأ أسرع، ووقت أقل في قراءة الطلبات يدوياً', 'Roles filled faster, and less time reading applications by hand'],
    ['قرارات توظيف موثّقة يمكن الدفاع عنها أمام المانح والإدارة', 'Documented hiring decisions you can defend to the funder and the board'],
  ].map(([ar, en], i) => ({ _key: 'kd6rpm' + i, _type: 'localeString', ar, en })),
});

/** insert `item` into `list` before the first element matching `before` (or at the end); replace it if its _key is there */
function upsertItem(list = [], item, before) {
  const out = list.filter((x) => x._key !== item._key);
  const at = before ? out.findIndex(before) : -1;
  if (at < 0) out.push(item); else out.splice(at, 0, item);
  return out;
}

export function transform(snap) {
  const sections = snap.sections.map((s) => ({ ...s, data: structuredClone(s.data) }));
  const settings = structuredClone(snap.settings);
  const byId = new Map(sections.map((s) => [s.id, s]));
  const edit = (id, fn) => { const s = byId.get(id); if (!s) throw new Error('missing section ' + id); fn(s.data, s); };

  // 1) counts
  for (const id of REPL_IDS) edit(id, (d, s) => { s.data = replaceDeep(d); });

  // 2) Home
  edit('kv3value', (d) => {
    d.title = ld('أربع نتائج نعمل عليها', 'Four results we work on');
    d.items = upsertItem(d.items, {
      _key: 'kd6value4', _type: 'card',
      t: ld('فريق جاهز وأفكار تنمو', 'A ready team, and ideas that grow'),
      d: T('فريق يتقن الذكاء الاصطناعي والأدوات الرقمية، وقسم يختبر الأفكار الجديدة قبل أن تصرف عليها', 'A team skilled in AI and digital tools, and a department that tests new ideas before you spend on them'),
      chipsLabel: ld('كيف نصل لها', 'How we get there'),
      chips: [['التدريب وبناء القدرات', 'Training & capacity building'], ['بناء قسم الابتكار', 'Innovation department']]
        .map(([ar, en], i) => ({ _key: 'kd6v4c' + i, _type: 'localeString', ar, en })),
    });
    d.min = 240;
  });
  edit('kprochome', (d) => {
    d.eyebrow = ld('', '');
    d.title = ld('منهجية عملنا، وتقرّر بعد أن ترى', 'Our method: you decide after you’ve seen it');
  });
  edit('k7b52009b64', (d) => { d.label = ld('', ''); d.note = ld('', ''); });
  edit('kac3478d69a', (d) => {
    d.depts = upsertItem(d.depts, { _key: 'kd6herodept', _type: 'localeString', ar: 'التوظيف', en: 'Recruitment' });
  });
  for (const id of ['kv3packages']) edit(id, (d) => { d.items = upsertItem(d.items, recruitCard(), (x) => x._key === 'kfo'); });
  for (const id of ['kv3o', 'kv3s', 'kv3y', 'kv314', 'kv31a']) edit(id, (d) => { d.items = upsertItem(d.items, recruitCard()); });
  edit('kv3i', (d) => { d.items = upsertItem(d.items, recruitTab()); });
  edit('kv3j', (d) => {
    // before the full-package item (the last), if there is one with a feature flag; else at the end
    d.items = upsertItem(d.items, recruitProgram(), (x) => x.feature || x.id === 'partner');
  });

  // 3) Sectors: the fifth, «المنشآت التجارية»
  const FIVE_T = ld('خمسة قطاعات، وتحدٍّ واحد: أن يُرى أثر عملك', 'Five sectors, one challenge: making the impact of your work seen');
  edit('kv3sectors', (d) => {
    d.title = FIVE_T;
    d.lead = T('نعمل مع المؤسسات التنموية والتعليمية والإغاثية والصحية، ومع المنشآت التجارية. لكل قطاع لغته ومؤشراته، ونحن نبدأ منها لا من قالب جاهز',
      'We work with development, educational, relief and health organizations, and with businesses. Each sector has its own language and indicators, and we start from them, not from a ready-made template');
    const c = commercial.sectorCard(false);
    d.items = upsertItem(d.items, { ...c, _key: 'kd6sectorcom', t: ld('المنشآت التجارية', 'Businesses'), tag: undefined, id: undefined });
  });
  edit('kv3n', (d) => { d.items = upsertItem(d.items, { ...commercial.sectorCard(true), _key: 'kd6sectorcomfull' }); });
  edit('kv3m', (d) => {
    d.title = FIVE_T;
    d.lead = T('نعمل مع المؤسسات التنموية والتعليمية والإغاثية والصحية، ومع المنشآت التجارية. تختلف في عملها، لكنها تشترك في الأقسام نفسها وفي سؤال واحد: كيف يرى من يموّلها أو يشتري منها أثر عملها؟ لكل قطاع لغته ومؤشراته، ونحن نبدأ منها لا من قالب جاهز',
      'We work with development, educational, relief and health organizations, and with businesses. They differ in their work, but share the same departments and one question: how do those who fund them or buy from them see the impact of their work? Each sector has its own language and indicators, and we start from them, not from a ready-made template');
    d.chips = upsertItem(d.chips, { _key: 'kd6chipcom', _type: 'localeString', ar: 'المنشآت التجارية', en: 'Businesses' });
  });

  // 4) Services («الحلول» → «الخدمات»): the hub page gets the four services under its head
  edit('kv3h', (d) => { d.kicker = ld('الخدمات', 'Services'); });

  // 5) Accelerator: the grant's new name, and the two grants
  edit('k29accoffer', (d) => {
    d.kicker = ld('منحة المسرّعة الذكية', 'The Smart Accelerator Grant');
  });

  // 6) the old grant page: hidden (the form stays)
  for (const s of sections) if (s.page === 'grant' && s.id.startsWith('k29') && s.id !== 'k29form') s.hidden = true;

  // ——— new sections ———
  const stories = byId.get('kstorieshome')?.data ?? {};
  const added = [
    sec('services', 'kd6sv-services', 'cardsSection', {
      eyebrow: L('الخدمات', 'Services'),
      title: L('أربع خدمات، تبدأ من حيث تقف مؤسستك', 'Four services, starting from where your organization stands'),
      variant: 'dept', min: 240,
      items: SERVICES.map(([, href, t, tE, d, dE]) => card({ t: L(t, tE), d: T(d, dE), cta: L('صفحة الخدمة', 'Service page'), href })),
    }),
    sec('accelerator', 'kd6acc-grants', 'cardsSection', {
      eyebrow: L('منح المسرّعة الذكية', 'The Smart Accelerator’s grants'),
      title: L('منحتان مفتوحتان الآن', 'Two grants open now'),
      min: 300,
      items: [
        card({ tag: L('للمؤسسات · 5 منح', 'For organizations · 5 grants'), t: L('منحة المسرّعة الذكية', 'The Smart Accelerator Grant'),
          d: T('12 ساعة تطبيقية يبني فيها فريق مؤسستك «عقلاً ذكياً» لمعرفتها، ويطبّقه على حالة حقيقية، مع تقرير أثر وخطة توسع. آخر موعد للتقديم 21/1/2027',
            '12 practical hours in which your organization’s team builds a “smart brain” for its knowledge and applies it to a real case, with an impact report and an expansion plan. Application deadline 21/1/2027'),
          cta: L('تفاصيل المنحة والتقديم', 'Grant details and applying'), href: '/accelerator/grant/' }),
        card({ tag: L('للنساء والفتيات في غزة', 'For women and girls in Gaza'), t: L('منحة Empower Her', 'Empower Her'),
          d: T('برنامج يساعد النساء والفتيات في غزة على استعادة الدخل ورقمنة مشاريعهن والربح عبر المهارات الرقمية والذكاء الاصطناعي. ادعم الدورة القادمة',
            'A programme that helps women and girls in Gaza regain income, digitize their projects and earn through digital skills and AI. Support the next cohort'),
          cta: L('تفاصيل المنحة', 'Grant details'), href: '/accelerator/grants/empower-her/' }),
      ],
    }),
    ...ai.sections(),
    ...digital.sections(stories),
    ...innovation.sections(),
    ...training.sections(),
    ...commercial.sections(),
    ...grants.grantSections(),
    ...grants.herSections(),
  ];
  for (const s of added) {
    const old = byId.get(s.id);
    if (old) { Object.assign(old, s, { position: old.position }); } else { sections.push(s); byId.set(s.id, s); }
  }

  // ——— order: each page's sections in the agreed order; positions renumbered site-wide ———
  const after = (page, id, prevId) => { // move `id` right after `prevId` within the page order
    const list = sections.filter((s) => s.page === page).sort((a, b) => (a.position ?? 1e9) - (b.position ?? 1e9));
    const me = list.find((s) => s.id === id);
    const rest = list.filter((s) => s.id !== id);
    rest.splice(rest.findIndex((s) => s.id === prevId) + 1, 0, me);
    return rest;
  };
  const order = new Map(); // page → ordered sections
  const pages = [...new Set(sections.map((s) => s.page))];
  for (const p of pages) order.set(p, sections.filter((s) => s.page === p).sort((a, b) => (a.position ?? 1e9) - (b.position ?? 1e9)));
  order.set('services', after('services', 'kd6sv-services', 'kv3h'));
  order.set('accelerator', after('accelerator', 'kd6acc-grants', 'k29accoffer'));
  // grant: the new page, with the form before the closing band; the hidden old sections at the end
  {
    const g = sections.filter((s) => s.page === 'grant');
    const fresh = grants.grantSections().map((x) => byId.get(x.id));
    const band = fresh.pop();
    const old = g.filter((s) => s.id.startsWith('k29') && s.id !== 'k29form').sort((a, b) => a.position - b.position);
    order.set('grant', [...fresh, byId.get('k29form'), band, ...old]);
  }
  // keep the site's page order, new pages after the existing ones
  const firstPos = (p) => Math.min(...order.get(p).map((s) => s.position ?? 1e9));
  const pageOrder = pages.sort((a, b) => firstPos(a) - firstPos(b));
  let pos = 0;
  for (const p of pageOrder) for (const s of order.get(p)) s.position = pos++;
  sections.sort((a, b) => a.position - b.position);

  // ——— settings: nav and page meta ———
  const nav = settings.navLinks;
  const navAt = (href) => nav.find((x) => x.href === href);
  const child = (key, href, ar, en) => ({ _key: key, _type: 'navChild', href, label: ld(ar, en) });
  const svc = navAt('/programs/');
  svc.label = ld('الخدمات', 'Services');
  svc.children = SERVICES.map(([id, href, ar, en]) => child('kd6n' + id, href, ar, en));
  const sectorsNav = navAt('/sectors/');
  sectorsNav.children = upsertItem(sectorsNav.children, child('kn3scommercial', '/sectors/commercial/', 'المنشآت التجارية', 'Businesses'));
  const acc = navAt('/accelerator/');
  acc.children = [
    child('kn29acc', '/accelerator/', 'عن المسرّعة', 'About the accelerator'),
    child('kn29grant', '/accelerator/grant/', 'منحة المسرّعة الذكية', 'The Smart Accelerator Grant'),
    child('kd6nher', '/accelerator/grants/empower-her/', 'منحة Empower Her', 'Empower Her grant'),
  ];

  const meta = settings.pageMeta ?? (settings.pageMeta = {});
  meta['svc-ai'] = ai.META;
  meta['svc-digital'] = digital.META;
  meta['svc-innovation'] = innovation.META;
  meta['svc-training'] = training.META;
  meta['sector-commercial'] = commercial.META;
  meta.grant = grants.GRANT_META;
  meta['empower-her'] = grants.HER_META;

  return { ...snap, sections, settings };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const [, , inp, out] = process.argv;
  const snap = JSON.parse(fs.readFileSync(inp, 'utf8'));
  const res = transform(snap);
  fs.writeFileSync(out, JSON.stringify(res));
  const n = (s) => s.sections.length;
  console.log(`sections ${n(snap)} → ${n(res)}; hidden ${res.sections.filter((s) => s.hidden).length}`);
}
