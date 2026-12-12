#!/usr/bin/env node
/* Dec 12, 2026: the Contact page becomes the landing page of the free 50-minute consultation and diagnosis session,
   from the document «جلسة استشارة وتشخيص لمؤسستكم - صفحة الهبوط والفورم» (Mohamed approved the mockup and chose:
   it replaces the Contact page, the session stays free, and the English page gets a translation of the new texts).
   The page, top to bottom: the head, «ماذا تخرجون به», «ماذا يحدث خلال الجلسة», «لمن هذه الجلسة؟», «خطوات الحجز»,
   the form (#book, the page's existing form section with new questions), its own FAQ, the closing band, and the
   existing «أو تواصل مباشرة» contact details.
   One time only: once the page's head (kd12-head) exists nothing is changed again, so later edits in the admin are
   never overwritten. Nothing is deleted. Same shape as content-release-dec09.mjs (one transaction, the content
   before kept in «السجل», the unpublished admin draft brought along).
     node scripts/content-dec12-consultation.mjs in.json out.json   → transform a snapshot file ({settings, sections})
     node scripts/content-dec12-consultation.mjs [--apply]          → the database (dry run without --apply) */
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

let n = 0;
const key = (p = 'k') => `kd12${p}${(++n).toString(36)}`;
const L = (ar, en) => ({ _type: 'localeString', ar, en });
const T = (ar, en) => ({ _type: 'localeText', ar, en });
const ls = (pairs) => pairs.map(([ar, en]) => ({ _key: key('l'), ...L(ar, en) }));
const sec = (id, type, data) => ({ id, page: 'contact', type, hidden: false, data });

export const HEAD = 'kd12-head';
const BOOK = '#book';
const CTA = ['سجّلوا طلبكم', 'Submit your request'];
const AXES = [
  ['الاستراتيجية والتوجه', 'Strategy and direction'],
  ['أهداف النمو', 'Growth goals'],
  ['العمليات والتشغيل', 'Operations'],
  ['التواجد الرقمي', 'Digital presence'],
  ['الجاهزية للتحول الرقمي', 'Digital transformation readiness'],
  ['الفريق والهيكل الإداري', 'Team and management structure'],
  ['الموارد والميزانية', 'Resources and budget'],
];

// beside the head's text (Blocks.tsx HeadSide): «ticket», «report» or «facts» — one is chosen, all three are kept so the
// admin can switch («شكل أعلى الصفحة»)
export const SIDE_KIND = process.env.DEC12_SIDE || 'facts'; // Mohamed chose the figures (Dec 12, 2026)
const side = () => ({
  kind: SIDE_KIND,
  // ticket
  badge: L('مجانية', 'Free'), label: L('مدة الجلسة', 'Session length'), big: '50', unit: L('دقيقة', 'minutes'),
  rows: [
    ['الصيغة', 'مكالمة مرئية عن بُعد', 'Format', 'Remote video call'],
    ['لمن', 'الملّاك والإدارة التنفيذية', 'For', 'Owners and executive leadership'],
    ['المحاور', 'سبعة محاور تشخيص', 'Areas', 'Seven diagnosis areas'],
    ['بعدها', 'ملخص مكتوب خلال 48 ساعة', 'After', 'Written summary within 48 hours'],
  ].map(([k, v, kE, vE]) => ({ _key: key('r'), _type: 'row', k: L(k, kE), v: L(v, vE) })),
  // report (a sample, and says so)
  stamp: L('مثال توضيحي', 'Sample'),
  title: L('ملخص التشخيص', 'Diagnosis summary'),
  sub: L('المحاور السبعة من 5، والأضعف يُعالج أولاً', 'The seven areas out of 5; the weakest is tackled first'),
  reportBadge: L('صفحة واحدة · خلال 48 ساعة', 'One page · within 48 hours'),
  bars: AXES.map(([t, tE], i) => ({ _key: key('a'), _type: 'bar', t: L(t, tE), v: [4, 3, 2, 3, 1, 4, 3][i] })),
  tags: ls([['عاجل', 'Urgent'], ['تطويري', 'Developmental'], ['تجميلي', 'Cosmetic']]),
  plan: [['30', 'يوماً', 'days'], ['60', 'يوماً', 'days'], ['90', 'يوماً', 'days']].map(([n, l, lE]) => ({ _key: key('p'), _type: 'step', n, l: L(l, lE) })),
  // facts
  facts: [['50', '50', 'دقيقة', 'minutes'], ['مجانية', 'Free', 'بدون أي تكلفة', 'at no cost'], ['7', '7', 'محاور تشخيص', 'diagnosis areas'], ['48', '48', 'ساعة ويصلكم الملخص', 'hours to your summary']]
    .map(([n, nE, l, lE]) => ({ _key: key('f'), _type: 'fact', n: L(n, nE), l: L(l, lE) })),
});

function sections() {
  n = 0;
  const head = sec(HEAD, 'landingHeadSection', {
    kicker: L('جلسة مجانية', 'Free session'),
    // no dash (Mohamed, Dec 12): «50 دقيقة» is the title's own second line
    title: L('جلسة استشارة وتشخيص لمؤسستكم', 'A consultation and diagnosis session for your organization'),
    titleSub: L('50 دقيقة مع فريق كلير أب', '50 minutes with the Clear Up team'),
    lead: T('للإدارة التنفيذية: تدخلون بتحديات متشابكة، وتخرجون بعقبات واضحة، وأولويات مفروزة، وخطة تبدؤون بها هذا الأسبوع.',
      'For executive leadership: you come in with tangled challenges, and leave with clear obstacles, sorted priorities, and a plan you can start this week.'),
    chips: ls([['50 دقيقة', '50 minutes'], ['مجانية', 'Free'], ['مكالمة مرئية عن بُعد', 'Remote video call'], ['ملخص مكتوب خلال 48 ساعة', 'Written summary within 48 hours']]),
    buttons: [{ _key: key('b'), _type: 'button', label: L(...CTA), href: BOOK }],
    note: L('المقاعد محدودة أسبوعياً، ونرد خلال يومي عمل.', 'Seats are limited each week, and we reply within two working days.'),
    side: side(),
  });
  const outcomes = sec('kd12-outcomes', 'cardsSection', {
    title: L('ماذا تخرجون به', 'What you walk away with'),
    variant: 'check', min: 210,
    items: [
      ['العقبات الأكبر أمام نمو مؤسستكم، مكتوبة بوضوح', 'The biggest obstacles to your organization’s growth, clearly written down'],
      ['تحدياتكم مفروزة إلى عاجل وتطويري وتجميلي، لتعرفوا أين تضعون جهدكم أولاً', 'Your challenges sorted into urgent, developmental and cosmetic, so you know where to put your effort first'],
      ['فرص التحول الرقمي المتاحة لكم، مرتبة حسب الأثر', 'The digital transformation opportunities open to you, ranked by impact'],
      ['خطة 30/60/90 يوماً، ومؤشر واحد تقيسون به التقدم', 'A 30/60/90-day plan, and one indicator to measure progress by'],
      ['ملخص مكتوب من صفحة واحدة يصلكم خلال 48 ساعة', 'A one-page written summary, sent to you within 48 hours'],
    ].map(([ar, en]) => ({ _key: key('c'), _type: 'card', d: T(ar, en) })),
  });
  const session = sec('kd12-session', 'cardsSection', {
    title: L('ماذا يحدث خلال الجلسة', 'What happens in the session'),
    variant: 'numbered', min: 280,
    items: [
      { _key: key('c'), _type: 'card', t: L('الصورة الحالية', 'The current picture'),
        d: T('نفهم مؤسستكم: أهدافها، ومؤشرات أدائها، وما جربتموه حتى الآن.', 'We understand your organization: its goals, its performance indicators, and what you have tried so far.') },
      { _key: key('c'), _type: 'card', t: L('التشخيص', 'The diagnosis'),
        d: T('نشخّص سبعة محاور، ثم نتعمق في أضعفها:', 'We diagnose seven areas, then go deep into the weakest:'),
        chips: ls(AXES) },
      { _key: key('c'), _type: 'card', t: L('القرار', 'The decision'),
        d: T('نفرز التحديات إلى ثلاث فئات:', 'We sort the challenges into three categories:'),
        bullets: ls([
          ['عاجل: ما يعطّل العمل أو يكلّفكم الآن، ويُحل أولاً', 'Urgent: what is blocking work or costing you now, solved first'],
          ['تطويري: ما يرفع الأداء، ويُخطَّط له خلال الأشهر القادمة', 'Developmental: what raises performance, planned for the coming months'],
          ['تجميلي: ما يحسّن الصورة لكنه لا يغيّر النتائج، ويُؤجَّل', 'Cosmetic: what improves the image but does not change results, postponed'],
        ]) },
    ],
    foot: T('ثم نسمّي العقبات الأكبر، ونرتب الأولويات، ونضع خطة واضحة.', 'Then we name the biggest obstacles, rank the priorities, and set a clear plan.'),
  });
  const fit = sec('kd12-fit', 'fitSection', {
    yesFirst: true,
    title: L('لمن هذه الجلسة؟', 'Who is this session for?'),
    yesTitle: L('مناسبة لكم إن كنتم:', 'It suits you if you:'),
    yes: ls([
      ['ملّاكاً أو أعضاء في الإدارة التنفيذية لمؤسسة، وتملكون القرار التنفيذي', 'Are owners or members of an organization’s executive leadership, and hold the executive decision'],
      ['تواجهون تحديات في النمو أو التشغيل أو التحول الرقمي، وتريدون رأياً خارجياً منظماً', 'Face challenges in growth, operations or digital transformation, and want a structured outside view'],
      ['لديكم صلاحية ووقت أو ميزانية لتنفيذ ما نتفق عليه', 'Have the authority and the time or budget to carry out what we agree on'],
    ]),
    noTitle: L('ليست مناسبة الآن إن كنتم:', 'It is not the right fit yet if you:'),
    no: ls([
      ['لا تملكون صلاحية القرار، ولا يمكنكم إشراك الإدارة التنفيذية', 'Do not hold decision-making authority, and cannot involve executive leadership'],
      ['تبحثون عن تنفيذ مباشر، أو عن اطلاع عام دون نية تنفيذ', 'Are looking for hands-on execution, or general insight with no intention to act'],
    ]),
  });
  const steps = sec('kd12-steps', 'cardsSection', {
    title: L('خطوات الحجز', 'How to book'),
    variant: 'timeline',
    items: [
      ['املؤوا الطلب', 'يستغرق 4–5 دقائق.', 'Fill in the request', 'It takes 4–5 minutes.'],
      ['نراجع طلبكم', 'ونرد عليكم خلال يومي عمل.', 'We review your request', 'And reply within two working days.'],
      ['احجزوا موعدكم', 'عبر الرابط الذي يصلكم بعد القبول.', 'Book your slot', 'Through the link you receive once accepted.'],
    ].map(([t, d, tE, dE]) => ({ _key: key('c'), _type: 'card', t: L(t, tE), d: T(d, dE) })),
    cta: { _type: 'button', label: L(...CTA), href: BOOK },
  });
  const faq = sec('kd12-faq', 'faqSection', {
    ownText: true,
    eyebrow: L('أسئلة', 'Questions'),
    title: L('الأسئلة الشائعة', 'Frequently asked questions'),
    items: [
      ['ما الذي نجهّزه قبل الجلسة؟', 'أهم مؤشرات الأداء في مؤسستكم (الإيرادات، والتكاليف التشغيلية، وأهداف السنة)، وما جربتموه لمواجهة التحدي.',
        'What should we prepare before the session?', 'Your organization’s key performance indicators (revenue, operating costs and the year’s goals), and what you have tried to tackle the challenge.'],
      ['هل يمكن أن يحضر أكثر من شخص من الإدارة؟', 'نعم، ونوصي بحضور صاحب القرار نفسه.',
        'Can more than one person from leadership attend?', 'Yes, and we recommend that the decision-maker attends in person.'],
      ['كيف تُعقد الجلسة؟', 'عن بُعد، بمكالمة مرئية.', 'How is the session held?', 'Remotely, on a video call.'],
      ['لماذا يُراجَع الطلب قبل الحجز؟', 'لنتأكد أن الجلسة ستفيدكم فعلاً، ولنجهّز لها قبل الموعد.',
        'Why is the request reviewed before booking?', 'To make sure the session will genuinely benefit you, and to prepare for it ahead of time.'],
      ['هل الجلسة مناسبة لكل القطاعات؟', 'نعم، إطار التشخيص يناسب المؤسسات في القطاع الخاص والقطاع غير الربحي.',
        'Is the session suitable for every sector?', 'Yes, the diagnosis framework suits organizations in both the private and the non-profit sectors.'],
    ].map(([q, a, qE, aE]) => ({ _key: key('q'), _type: 'faqItem', q: L(q, qE), a: T(a, aE) })),
  });
  const band = sec('kd12-band', 'ctaBandSection', {
    anchor: 'ready',
    title: [{ _key: key('t'), ...L('جاهزون لتعرفوا أين تقف مؤسستكم؟', 'Ready to find out where your organization stands?') }],
    lead: T('املؤوا الطلب الآن، وخذوا خطوتكم الأولى بوضوح.', 'Fill in the request now, and take your first step with clarity.'),
    cta: L(...CTA),
    href: BOOK,
  });
  return { head, outcomes, session, fit, steps, faq, band };
}

const opt = (pairs) => ls(pairs);
const field = (name, ar, en, o = {}) => ({ _key: key('f'), _type: 'field', name, label: L(ar, en), ...o });

/** The form's new content (the section keeps its id, place, anchor and design). */
export function formData(old = {}) {
  return {
    ...(old.design ? { design: old.design } : {}),
    anchor: 'book',
    heading: 'h2',
    kicker: L('الطلب', 'The request'),
    title: L('جلسة استشارة وتشخيص لمؤسستكم (50 دقيقة)', 'A consultation and diagnosis session for your organization (50 minutes)'),
    lead: T('جلسة مرئية مجانية مدتها 50 دقيقة للإدارة التنفيذية، تخرجون منها بالعقبات الأكبر أمام نمو مؤسستكم، وأولويات مفروزة، وخطة واضحة، وملخص مكتوب من صفحة واحدة. المقاعد محدودة أسبوعياً، ونرد خلال يومي عمل.',
      'A free 50-minute video session for executive leadership. You leave with the biggest obstacles to your organization’s growth, sorted priorities, a clear plan, and a one-page written summary. Seats are limited each week, and we reply within two working days.'),
    note: L('النجمة (*) تعني أن السؤال إلزامي.', 'An asterisk (*) means the question is required.'),
    steps: [
      { _key: key('s'), _type: 'step', t: L('معلومات التواصل', 'Contact details'), fields: [
        field('name', 'الاسم الكامل', 'Full name', { required: true, half: true }),
        field('email', 'البريد الإلكتروني', 'Email', { type: 'email', required: true, half: true }),
        field('phone', 'رقم واتساب للتذكير بالموعد (اختياري)', 'WhatsApp number for appointment reminders (optional)', { type: 'tel' }),
        field('role', 'المسمى الوظيفي', 'Job title', { type: 'radio', required: true, options: opt([
          ['مالك أو شريك', 'Owner or partner'], ['رئيس تنفيذي أو مدير عام', 'CEO or general manager'],
          ['مدير تنفيذي (عمليات، مالية، تسويق، تقنية…)', 'Executive director (operations, finance, marketing, technology…)'],
          ['عضو مجلس إدارة', 'Board member'], ['عضو في الفريق الإداري', 'Member of the management team'], ['غير ذلك', 'Other'],
        ]) }),
      ] },
      { _key: key('s'), _type: 'step', t: L('عن المؤسسة', 'About the organization'), fields: [
        field('org', 'اسم المؤسسة وموقعها الإلكتروني', 'Organization name and website', { required: true }),
        field('sector', 'قطاع المؤسسة', 'Sector', { type: 'radio', required: true, prefill: 'focus', options: opt([
          ['تقنية', 'Technology'], ['تجارة وتوزيع', 'Trade and distribution'], ['خدمات', 'Services'], ['تعليم وتدريب', 'Education and training'],
          ['صحة', 'Health'], ['صناعة', 'Manufacturing'], ['غير ربحي أو حكومي', 'Non-profit or government'], ['غير ذلك', 'Other'],
        ]) }),
        field('age', 'عمر المؤسسة', 'Organization age', { type: 'radio', required: true, options: opt([
          ['أقل من سنتين', 'Less than 2 years'], ['2–5 سنوات', '2–5 years'], ['6–10 سنوات', '6–10 years'], ['أكثر من 10 سنوات', 'More than 10 years'],
        ]) }),
        field('staff', 'عدد الموظفين', 'Number of employees', { type: 'radio', required: true, options: opt([
          ['أقل من 10', 'Fewer than 10'], ['10–50', '10–50'], ['51–200', '51–200'], ['أكثر من 200', 'More than 200'],
        ]) }),
      ] },
      { _key: key('s'), _type: 'step', t: L('التحدي', 'The challenge'), fields: [
        field('challenge', 'صِفوا في سطرين أو ثلاثة أكبر تحدٍّ يواجه مؤسستكم الآن', 'In two or three lines, describe the biggest challenge your organization faces right now', { type: 'textarea', required: true }),
        field('axes', 'قيّموا كل محور في مؤسستكم من 1 (ضعيف) إلى 5 (ممتاز)', 'Rate each area of your organization from 1 (weak) to 5 (excellent)', {
          type: 'scale', required: true, options: opt(AXES), low: L('1 ضعيف', '1 weak'), high: L('5 ممتاز', '5 excellent') }),
        field('goal', 'ما النتيجة التي تريدون الوصول إليها خلال 90 يوماً؟', 'What result do you want to reach within 90 days?', { type: 'textarea', required: true }),
        field('digital', 'ما التحول الرقمي الذي تفكرون فيه خلال السنة القادمة؟ (اختياري)', 'What digital transformation are you considering over the next year? (optional)', { type: 'textarea' }),
        field('authority', 'هل لدى الإدارة صلاحية ووقت أو ميزانية لتنفيذ التوصيات خلال الأشهر الثلاثة القادمة؟', 'Does leadership have the authority and the time or budget to act on the recommendations within the next three months?', {
          type: 'radio', required: true, options: opt([['نعم', 'Yes'], ['جزئياً', 'Partly'], ['ليس الآن', 'Not now']]) }),
      ] },
    ],
    labels: {
      next: L('التالي', 'Next'), back: L('→ رجوع', '← Back'), step: L('الخطوة', 'Step'), of: L('من', 'of'),
      required: L('أكملوا الحقول المطلوبة (*) للمتابعة', 'Complete the required fields (*) to continue'),
      sending: L('جاري الإرسال…', 'Sending…'),
    },
    submit: L('أرسلوا الطلب', 'Send the request'),
    success: T('وصل طلبكم، شكراً لكم. سنراجعه ونرد عليكم خلال يومي عمل. إن قُبل الطلب ستصلكم رسالة فيها رابط الحجز. ننصحكم بتجهيز أهم مؤشرات الأداء في مؤسستكم قبل الجلسة: الإيرادات، والتكاليف التشغيلية، وأهداف السنة الحالية.',
      'Your request has arrived, thank you. We will review it and reply within two working days. If it is accepted, you will receive a message with the booking link. We recommend preparing your organization’s key performance indicators before the session: revenue, operating costs, and this year’s goals.'),
  };
}

const PAGE_META = {
  title: L('جلسة استشارة وتشخيص مجانية لمؤسستكم', 'A free consultation and diagnosis session for your organization'),
  description: T('جلسة مرئية مجانية مدتها 50 دقيقة للإدارة التنفيذية: العقبات الأكبر أمام نمو مؤسستكم، وأولويات مفروزة، وخطة 30/60/90 يوماً، وملخص مكتوب خلال 48 ساعة.',
    'A free 50-minute video session for executive leadership: the biggest obstacles to your organization’s growth, sorted priorities, a 30/60/90-day plan, and a written summary within 48 hours.'),
};

/** {settings, sections} → the same with the new Contact page. Applied once (the head is the marker). */
export function transform(content) {
  if (content.sections.some((s) => s.id === HEAD)) return { content, changed: false };
  const s = sections();
  const contact = content.sections.filter((x) => x.page === 'contact');
  const form = contact.find((x) => x.type === 'formSection' && !x.hidden) ?? contact.find((x) => x.type === 'formSection');
  const newForm = form ? { ...form, hidden: false, data: formData(form.data) } : { id: 'kd12-form', page: 'contact', type: 'formSection', hidden: false, data: formData() };
  // the page's other sections (the contact details, anything the admin added) stay, after the new ones
  const rest = contact.filter((x) => x !== form);
  const page = [s.head, s.outcomes, s.session, s.fit, s.steps, newForm, s.faq, s.band, ...rest];
  const at = content.sections.findIndex((x) => x.page === 'contact');
  const others = content.sections.filter((x) => x.page !== 'contact');
  const pos = at < 0 ? others.length : content.sections.slice(0, at).filter((x) => x.page !== 'contact').length;
  const out = [...others.slice(0, pos), ...page, ...others.slice(pos)];
  const settings = { ...content.settings, pageMeta: { ...(content.settings?.pageMeta ?? {}), contact: { ...((content.settings?.pageMeta ?? {}).contact ?? {}), ...PAGE_META } } };
  return { content: { settings, sections: out }, changed: true };
}

const MARK = 'محتوى 12 ديسمبر: صفحة جلسة الاستشارة والتشخيص (تواصل)';
const canon = (v) => (Array.isArray(v) ? v.map(canon) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
const same = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
const rowOf = (s) => ({ id: s.id, page: s.page, type: s.type, hidden: !!s.hidden, data: s.data });

async function main() {
  const args = process.argv.slice(2).filter((x) => !x.startsWith('--'));
  const apply = process.argv.includes('--apply');
  if (args.length >= 2) {
    const snap = JSON.parse(fs.readFileSync(args[0], 'utf8'));
    const { content, changed } = transform({ settings: snap.settings, sections: snap.sections });
    fs.writeFileSync(args[1], JSON.stringify(content));
    console.log(`content-dec12: sections ${snap.sections.length} -> ${content.sections.length}${changed ? '' : ' (already applied)'}`);
    return;
  }
  const url = process.env.DATABASE_URL;
  if (!url) { console.log('content-dec12: no DATABASE_URL — skipped'); return; }
  const { default: pg } = await import('pg');
  const { pgSsl } = await import('./db-ssl.mjs');
  const client = new pg.Client({ connectionString: url, ssl: pgSsl(url) });
  try {
    await client.connect();
    await client.query('BEGIN');
    const done = await client.query('SELECT 1 FROM site_v2_versions WHERE detail = $1 LIMIT 1', [MARK]);
    if (done.rows.length) { await client.query('ROLLBACK'); console.log('content-dec12: already applied — nothing to do'); return; }
    const st = await client.query('SELECT data FROM site_v2_settings WHERE id = 1');
    const rows = await client.query('SELECT id, page, type, hidden, data FROM site_v2_sections ORDER BY position');
    const before = { settings: st.rows[0]?.data ?? {}, sections: rows.rows.map(rowOf) };
    if (!before.sections.length) { await client.query('ROLLBACK'); console.log('content-dec12: no content in site_v2_sections — skipped'); return; }
    const { content, changed } = transform(before);
    const lost = before.sections.filter((x) => !content.sections.some((y) => y.id === x.id));
    if (lost.length) throw new Error('a section would be dropped: ' + lost.map((x) => x.id).join(','));
    const old = new Map(before.sections.map((x, i) => [x.id, { ...x, position: i }]));
    const added = content.sections.filter((x) => !old.has(x.id));
    const moved = content.sections.filter((x, i) => { const o = old.get(x.id); return o && (o.position !== i || !!o.hidden !== !!x.hidden || !same(o.data, x.data)); });
    console.log(`content-dec12: sections ${before.sections.length} -> ${content.sections.length}; ${added.length} new, ${moved.length} changed`);
    if (!apply || !changed) {
      await client.query('ROLLBACK');
      console.log(apply ? 'content-dec12: already applied — nothing to do' : 'content-dec12: dry run — nothing written (add --apply)');
      return;
    }
    await client.query('INSERT INTO site_v2_versions (user_email, action, detail, snapshot) VALUES ($1, $2, $3, $4)',
      ['content-script', 'content', MARK, JSON.stringify(before)]);
    await client.query('UPDATE site_v2_settings SET data = $1, updated_at = now() WHERE id = 1', [JSON.stringify(content.settings)]);
    for (const [i, x] of content.sections.entries()) {
      const o = old.get(x.id);
      if (!o) await client.query('INSERT INTO site_v2_sections (id, page, type, position, hidden, data) VALUES ($1, $2, $3, $4, $5, $6)', [x.id, x.page, x.type, i, !!x.hidden, JSON.stringify(x.data)]);
      else if (o.position !== i || !!o.hidden !== !!x.hidden || !same(o.data, x.data)) await client.query('UPDATE site_v2_sections SET position = $2, hidden = $3, data = $4, updated_at = now() WHERE id = $1', [x.id, i, !!x.hidden, JSON.stringify(x.data)]);
    }
    const draft = await client.query('SELECT data FROM site_v2_drafts WHERE id = 1');
    if (draft.rows[0] && Array.isArray(draft.rows[0].data?.sections) && draft.rows[0].data.sections.length) {
      const d = transform({ settings: draft.rows[0].data.settings ?? {}, sections: draft.rows[0].data.sections }).content;
      await client.query('UPDATE site_v2_drafts SET data = $1 WHERE id = 1', [JSON.stringify({ ...draft.rows[0].data, ...d })]);
      console.log('content-dec12: the unpublished admin draft was brought along');
    }
    await client.query('COMMIT');
    console.log('content-dec12: applied (the previous content is in «السجل»).');
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('content-dec12: NOT APPLIED:', e.message);
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => {});
  }
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
