#!/usr/bin/env node
/* Nov 29, 2026 — «منحة العقل الذكي» + the English site (Mohamed):
   1. The accelerator's grant becomes its own landing page, /<lang>/accelerator/grant/ (page id "grant"), built
      from the grant document «استمارة منحة العقل الذكي — مبنية على المعايير العالمية» (Google Doc, Nov 29, 2026).
      Mohamed chose the document's version over the accelerator page's: its eligibility conditions, its five
      weighted criteria, its 12-hour «smart brain» programme and stages, and the grant page under the accelerator.
      Only what an applicant should see is published: the document's internal parts (the scoring codes, the
      paid-conversion path, the marketing action per score band, BANT/MEDDIC) stay out.
   2. The accelerator page keeps its head and its three tracks; its five outputs follow the document; its old
      eligibility, criteria, stages and form are hidden (not deleted: «إظهار» in the admin brings them back) and a
      strip sends visitors to the grant page. Every «/accelerator/#apply|#eligibility» link goes to the grant page;
      the home offer and the Programs page's first step describe the document's programme.
   3. The menu: «المسرّعة الذكية» opens a dropdown (عن المسرّعة · منحة العقل الذكي), like «القطاعات».
   4. English: every text whose English is empty, a copy of the Arabic, or older Arabic gets its English from
      scripts/content-nov29-en.mjs. A text the admin already wrote in English is never touched.

   Like content-nov14.mjs: one transaction, the content as it was before kept in «السجل» (site_v2_versions →
   «رجوع لما قبل هذا» in the admin), the unpublished draft (if any) changed the same way, and idempotent — a
   second run changes nothing, and a text changes only while it still holds the exact old wording.

     node --env-file=.env.local scripts/content-nov29.mjs            → dry run: prints what would change
     node --env-file=.env.local scripts/content-nov29.mjs --apply    → writes it (live within the hour, or at once on
                                                                         the next deploy or «نشر» in the admin) */

import { pathToFileURL } from 'node:url';
import { EN, translate } from './content-nov29-en.mjs';

const L = (ar, en) => ({ _type: 'localeString', ar, en });
const T = (ar, en) => ({ _type: 'localeText', ar, en });
let n = 0;
const key = (p = 'g') => `k29${p}${(++n).toString(36)}`;
const K = (o, p) => ({ _key: key(p), ...o });
const opts = (pairs) => pairs.map(([ar, en]) => K(L(ar, en), 'o'));
const field = (name, ar, en, extra = {}) => ({ _key: key('f'), _type: 'field', name, label: L(ar, en), ...extra });
const YES_NO = [['نعم', 'Yes'], ['لا', 'No']];

// the bundled department texts (src/content/departments.ts, no imports) — read with Node's built-in TypeScript stripping;
// when that is unavailable the department sections are simply not created and the pages keep the bundled text
async function loadDepartments() {
  try {
    const { DEPARTMENTS } = await import('../src/content/departments.ts');
    const { deptRowData } = await import('../src/lib/dept-override.ts');
    return [DEPARTMENTS ?? [], deptRowData];
  } catch (e) { console.log('content-nov29: department texts not read (' + String(e.message).split('\n')[0] + ') — department sections skipped'); return [[], null]; }
}
const clone = (v) => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
const canon = (v) => (Array.isArray(v) ? v.map(canon) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
const same = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));

export const DEADLINE = '21/1/2027'; // the accelerator's last day to apply (Mohamed, Nov 25, 2026) — unchanged
export const GRANT = '/accelerator/grant/';
export const GRANT_IDS = ['k29head', 'k29hours', 'k29elig', 'k29stages', 'k29weights', 'k29commit', 'k29form', 'k29band'];
export const ACC_OFFER_ID = 'k29accoffer';

// ═════════════════════════ the grant page ═════════════════════════
export function grantSections() {
  n = 0;
  const sec = (id, type, data) => ({ id, page: 'grant', type, hidden: false, data });
  return [
    sec('k29head', 'landingHeadSection', {
      kicker: L('منحة ممولة بالكامل · 5 مؤسسات فقط في هذه الدورة', 'Fully funded grant · only 5 organizations this round'),
      title: L('منحة العقل الذكي: 12 ساعة عمل مجانية نبني فيها عقلاً ذكياً لمؤسستك', 'The Smart Brain Grant: 12 free working hours to build your organization a smart brain'),
      lead: T('تمنح كلير أب خمس مؤسسات فقط 12 ساعة عمل مجانية لبناء عقل ذكي يجمع معرفة مؤسستك وتقاريرها ويجيب فريقك فوراً. الاختيار تنافسي ويعتمد على الجاهزية والالتزام',
        'Clear Up is giving just five organizations 12 free working hours to build a smart brain that brings together your organization’s knowledge and reports and answers your team instantly. Selection is competitive and based on readiness and commitment'),
      chips: [K(L('12 ساعة على 3 إلى 4 أسابيع', '12 hours over 3 to 4 weeks'), 'c'), K(L('5 مؤسسات ومؤسستان احتياط', '5 organizations and 2 on standby'), 'c'), K(L('الاستمارة تأخذ 12 دقيقة', 'The application takes 12 minutes'), 'c')],
      buttons: [
        { _key: key('b'), _type: 'button', label: L('قدّم طلب مؤسستك', 'Apply for your organization'), href: GRANT + '#apply' },
        { _key: key('b'), _type: 'button', label: L('شروط الأهلية', 'Eligibility'), href: GRANT + '#eligibility' },
      ],
      note: L(`آخر موعد للتقديم: ${DEADLINE}`, `Application deadline: ${DEADLINE}`),
    }),
    sec('k29hours', 'cardsSection', {
      eyebrow: L('ماذا تشمل الـ 12 ساعة', 'What the 12 hours cover'),
      title: L('من مشكلة واحدة إلى عقل ذكي يستخدمه فريقك', 'From one problem to a smart brain your team uses'),
      lead: T('خمس جلسات على 3 إلى 4 أسابيع، ولكل جلسة مخرج واضح', 'Five sessions over 3 to 4 weeks, each with a clear output'),
      variant: 'numbered', min: 200,
      items: [
        ['ساعتان', 'تشخيص وتحديد حالة الاستخدام', 'مؤشر نجاح قبل وبعد نتفق عليه معاً', '2 hours', 'Diagnosis and choosing the use case', 'A before-and-after success measure we agree on together'],
        ['3 ساعات', 'تجهيز المعرفة والبيانات', 'قاعدة معرفة منظمة من ملفات مؤسستك', '3 hours', 'Preparing knowledge and data', 'An organized knowledge base from your organization’s files'],
        ['4 ساعات', 'بناء العقل الذكي', 'نموذج يعمل على حالة استخدام واحدة', '4 hours', 'Building the smart brain', 'A working model on one use case'],
        ['ساعتان', 'تدريب الفريق والاختبار', '5 موظفين يستخدمونه فعلياً في عملهم', '2 hours', 'Team training and testing', '5 staff actually using it in their work'],
        ['ساعة', 'يوم العرض وخطة التوسع', 'تقرير أثر قبل وبعد، وخطة للتوسع', '1 hour', 'Demo day and scale-up plan', 'A before-and-after impact report and a plan to scale'],
      ].map(([ta, t, d, te, tE, dE]) => ({ _key: key('i'), _type: 'card', tag: L(ta, te), t: L(t, tE), d: T(d, dE) })),
    }),
    sec('k29elig', 'cardsSection', {
      anchor: 'eligibility',
      eyebrow: L('شروط الأهلية (نعم / لا)', 'Eligibility (yes / no)'),
      title: L('هل مؤسستك مؤهلة؟', 'Is your organization eligible?'),
      variant: 'check', min: 260,
      items: [
        ['مسجلة وتعمل منذ سنة على الأقل، وفيها 5 موظفين فأكثر', 'Registered and operating for at least a year, with 5 or more staff'],
        ['لديها معرفة مكتوبة يمكن مشاركتها (سياسات، أدلة، تقارير، أسئلة متكررة)', 'Has written knowledge it can share (policies, manuals, reports, FAQs)'],
        ['يحضر صاحب القرار (المدير التنفيذي أو المدير العام) جلسة البداية ويوم العرض شخصياً', 'The decision-maker (executive or general director) attends the first session and demo day in person'],
        ['تعيّن منسقاً داخلياً يخصص 3 ساعات أسبوعياً لمدة 4 أسابيع', 'Appoints an internal coordinator for 3 hours a week over 4 weeks'],
        ['يسمح نظامها الداخلي وممولوها باستخدام أدوات ذكاء اصطناعي سحابية على جزء من بياناتها غير الحساسة', 'Its internal rules and funders allow cloud AI tools on part of its non-sensitive data'],
      ].map(([ar, en]) => ({ _key: key('i'), _type: 'card', t: L(ar, en) })),
      foot: T('أي إجابة «لا» تعني أن هذه الدورة لا تناسب مؤسستكم الآن، ويسعدنا أن نبقى على تواصل للدورات القادمة',
        'A single “no” means this round isn’t the right fit for your organization yet, and we’d be glad to stay in touch for the next rounds'),
      cta: { label: L('قدّم طلب مؤسستك', 'Apply for your organization'), href: GRANT + '#apply' },
    }),
    sec('k29stages', 'cardsSection', {
      eyebrow: L('مراحل المنحة', 'How the grant works'),
      title: L('خمس مراحل، من الطلب حتى يوم العرض', 'Five stages, from application to demo day'),
      variant: 'numbered', min: 220,
      items: [
        ['التقديم', 'استمارة إلكترونية تأخذ 10 إلى 12 دقيقة، مفتوحة حتى آخر موعد للتقديم', 'Application', 'An online form that takes 10 to 12 minutes, open until the deadline'],
        ['فرز الأهلية', 'نتحقق من شروط الأهلية الخمسة', 'Eligibility check', 'We check the five eligibility conditions'],
        ['التقييم بالدرجات', 'حسب المعايير المنشورة أدناه، ونختار أعلى 10 مؤسسات', 'Scoring', 'Against the criteria published below; the top 10 go through'],
        ['مكالمة تأهيل', '20 دقيقة مع صاحب القرار شخصياً، ونختار 5 مؤسسات ومؤسستين احتياط', 'Qualifying call', '20 minutes with the decision-maker in person; we choose 5 organizations and 2 on standby'],
        ['التنفيذ', '12 ساعة على 3 إلى 4 أسابيع بعد توقيع اتفاقية الالتزام، تنتهي بيوم عرض النتائج', 'Delivery', '12 hours over 3 to 4 weeks after signing the commitment agreement, ending with a results demo day'],
      ].map(([t, d, tE, dE]) => ({ _key: key('i'), _type: 'card', t: L(t, tE), d: T(d, dE) })),
      foot: T('كل المتقدمين مدعوون لجلسة تعريفية جماعية عن الذكاء الاصطناعي للمؤسسات', 'Every applicant is invited to a group introductory session on AI for organizations'),
    }),
    sec('k29weights', 'weightsSection', {
      eyebrow: L('كيف نختار (معايير التقييم من 100)', 'How we choose (scored out of 100)'),
      title: L('ننشر معاييرنا كاملة لأننا نطلب الشفافية نفسها من المؤسسات التي نعمل معها', 'We publish our criteria in full, because we ask the same transparency of the organizations we work with'),
      items: [
        ['القرار والمسؤول التنفيذي', 20, 'Decision-maker and executive lead'],
        ['وضوح المشكلة والأثر المتوقع', 20, 'A clear problem and expected impact'],
        ['الجاهزية الرقمية', 20, 'Digital readiness'],
        ['القدرة التمويلية والاستعداد للتوسع', 25, 'Funding capacity and readiness to scale'],
        ['الالتزام والموافقة على نشر قصة النجاح', 15, 'Commitment and consent to share the success story'],
      ].map(([ar, w, en]) => ({ _key: key('i'), _type: 'criterion', t: L(ar, en), w })),
      totalLabel: L('درجة، موزّعة على خمسة معايير', 'points, across five criteria'),
      notes: [
        { _key: key('n'), _type: 'note', t: L('قواعد الاختيار النهائي', 'Final selection rules'), bullets: [
          K(L('لا أكثر من مؤسستين من نوع العمل نفسه، لتكون القصص الخمس متنوعة', 'No more than two organizations of the same type of work, so the five stories are varied'), 'u'),
          K(L('مزيج من المؤسسات المحلية والشركاء التنفيذيين لمنظمات دولية', 'A mix of local organizations and implementing partners of international organizations'), 'u'),
          K(L('صفر في معيار القرار أو الجاهزية الرقمية يعني الاستبعاد، مهما كان المجموع', 'A zero on decision-maker or digital readiness means exclusion, whatever the total'), 'u'),
        ] },
      ],
    }),
    sec('k29commit', 'cardsSection', {
      eyebrow: L('اتفاقية التزام من صفحة واحدة', 'A one-page commitment agreement'),
      title: L('نوقّعها قبل أول ساعة عمل، لأن المنحة مشروع جاد للطرفين', 'Signed before the first working hour, because the grant is a serious project for both sides'),
      min: 280,
      items: [
        { t: ['التزامات المؤسسة', 'The organization commits to'], bullets: [
          ['حضور صاحب القرار لجلسة البداية ويوم العرض', 'The decision-maker attends the first session and demo day'],
          ['منسق داخلي 3 ساعات أسبوعياً', 'An internal coordinator, 3 hours a week'],
          ['تسليم الملفات خلال 5 أيام عمل من القبول', 'Sharing the files within 5 working days of acceptance'],
          ['5 موظفين يستخدمون العقل الذكي أسبوعين ويقدّمون ملاحظاتهم', '5 staff using the smart brain for two weeks and sharing feedback'],
        ] },
        { t: ['التزامات كلير أب', 'Clear Up commits to'], bullets: [
          ['تسليم نموذج يعمل على حالة الاستخدام المتفق عليها', 'Delivering a working model on the agreed use case'],
          ['تدريب الفريق', 'Training the team'],
          ['تقرير أثر قبل وبعد', 'A before-and-after impact report'],
          ['سرية البيانات', 'Keeping your data confidential'],
        ] },
        { t: ['النشر والمواعيد', 'Publishing and deadlines'], bullets: [
          ['قصة نجاح وشهادة بموافقتكم، مع حقكم في مراجعة النص قبل النشر', 'A success story and testimonial with your consent, and the right to review the text before it is published'],
          ['إذا تأخرت المؤسسة أكثر من 10 أيام عن المواعيد، تنتقل المنحة للمؤسسة الاحتياط', 'If the organization falls more than 10 days behind schedule, the grant moves to a standby organization'],
          ['اجتماع مراجعة من 30 دقيقة بعد المنحة لعرض خطة التوسع', 'A 30-minute review meeting after the grant to present the scale-up plan'],
        ] },
      ].map((c) => ({ _key: key('i'), _type: 'card', t: L(...c.t), bullets: c.bullets.map(([ar, en]) => K(L(ar, en), 'u')) })),
    }),
    sec('k29form', 'formSection', formData()),
    sec('k29band', 'ctaBandSection', {
      title: [K(L('ليست مؤسستك جاهزة للمنحة بعد؟', 'Not ready for the grant yet?'), 't'), K(L('ابدأ بجلسة تشخيص مجانية', 'Start with a free diagnosis session'), 't')],
      lead: T('تخرج منها بملاحظة مكتوبة وخطوة أولى واضحة، سواء عملت معنا بعدها أم لا', 'You leave with a written note and a clear first step, whether you work with us afterwards or not'),
      cta: L('احجز جلسة التشخيص المجانية', 'Book the free diagnosis session'),
      whatsapp: L('أو تحدّث معنا على واتساب', 'Or talk to us on WhatsApp'),
    }),
  ];
}

/** The application: the document's seven sections as seven short steps (its 34 questions), the first a yes/no gate. */
function formData() {
  const step = (ar, en, fields, extra = {}) => ({ _key: key('s'), _type: 'step', t: L(ar, en), fields, ...extra });
  const radio = (name, ar, en, pairs, extra = {}) => field(name, ar, en, { type: 'radio', options: opts(pairs), ...extra });
  const checks = (name, ar, en, pairs, extra = {}) => field(name, ar, en, { type: 'checks', options: opts(pairs), ...extra });
  const text = (name, ar, en, extra = {}) => field(name, ar, en, extra);
  const area = (name, ar, en, extra = {}) => field(name, ar, en, { type: 'textarea', ...extra });
  return {
    anchor: 'apply',
    kicker: L('استمارة التقديم', 'Application form'),
    title: L('قدّم طلب مؤسستك', 'Apply for your organization'),
    lead: T(`سبع خطوات قصيرة، معظمها اختيارات جاهزة، وتأخذ نحو 12 دقيقة. آخر موعد للتقديم: ${DEADLINE}`,
      `Seven short steps, mostly ready-made choices, taking about 12 minutes. Application deadline: ${DEADLINE}`),
    aside: {
      t: L('قبل أن تبدأ، جهّز', 'Before you start, have ready'),
      items: [
        ['سنة التأسيس وبيانات التواصل', 'Your founding year and contact details'],
        ['المنح التي حصلتم عليها خلال آخر سنتين', 'The grants you received in the last two years'],
        ['المشكلة الواحدة التي تريدون حلّها، وكم تكلّفكم اليوم', 'The one problem you want solved, and what it costs you today'],
        ['اسم الشخص التنفيذي المسؤول والمنسق الداخلي', 'The names of the executive lead and the internal coordinator'],
      ].map(([ar, en]) => K(L(ar, en), 'a')),
      fitTitle: L('الوقت المتوقع', 'Time needed'),
      fit: T('نحو 12 دقيقة', 'About 12 minutes'),
    },
    steps: [
      step('شروط الأهلية', 'Eligibility', [
        radio('e_reg', 'هل مؤسستكم مسجلة وتعمل منذ سنة على الأقل، وفيها 5 موظفين فأكثر؟', 'Is your organization registered and operating for at least a year, with 5 or more staff?', YES_NO, { required: true }),
        radio('e_docs', 'هل لديكم معرفة مكتوبة يمكن مشاركتها (سياسات، أدلة، تقارير، أسئلة متكررة)؟', 'Do you have written knowledge you can share (policies, manuals, reports, FAQs)?', YES_NO, { required: true }),
        radio('e_lead', 'هل سيحضر صاحب القرار (المدير التنفيذي أو المدير العام) جلسة البداية ويوم العرض شخصياً؟', 'Will the decision-maker (executive or general director) attend the first session and demo day in person?', YES_NO, { required: true }),
        radio('e_coord', 'هل يمكنكم تعيين منسق داخلي يخصص 3 ساعات أسبوعياً لمدة 4 أسابيع؟', 'Can you appoint an internal coordinator for 3 hours a week over 4 weeks?', YES_NO, { required: true }),
        radio('e_cloud', 'هل يسمح لكم نظامكم الداخلي وممولوكم باستخدام أدوات ذكاء اصطناعي سحابية على جزء من بياناتكم غير الحساسة؟', 'Do your internal rules and funders allow cloud AI tools on part of your non-sensitive data?', YES_NO, { required: true }),
      ], { gate: true }),
      step('بيانات المؤسسة', 'Your organization', [
        text('org', 'اسم المؤسسة', 'Organization name', { required: true, half: true }),
        text('website', 'الموقع الإلكتروني', 'Website', { half: true }),
        text('year', 'سنة التأسيس', 'Year founded', { required: true, half: true }),
        text('area', 'الدولة والمدينة', 'Country and city', { half: true }),
        checks('kind', 'نوع العمل (اختر كل ما ينطبق)', 'Type of work (choose all that apply)', [['إغاثي', 'Relief'], ['تنموي', 'Development'], ['تكنولوجي', 'Technology'], ['تعليمي', 'Education'], ['صحي', 'Health'], ['أخرى', 'Other']], { required: true }),
        text('kind_other', 'إذا اخترت «أخرى»، اكتبها', 'If you chose “Other”, tell us which'),
        radio('staff', 'عدد الموظفين', 'Number of staff', [['5–20', '5–20'], ['21–50', '21–50'], ['51–200', '51–200'], ['أكثر من 200', 'More than 200']]),
        radio('local', 'هل أنتم مؤسسة محلية أو شريك تنفيذي لمنظمة دولية؟', 'Are you a local organization or an implementing partner of an international organization?', [['مؤسسة محلية', 'Local organization'], ['شريك تنفيذي لمنظمة دولية', 'Implementing partner of an international organization']]),
        text('name', 'اسم مقدّم الطلب', 'Applicant’s name', { required: true, half: true }),
        text('phone', 'رقم التواصل', 'Contact number', { type: 'tel', required: true, half: true }),
        text('email', 'الإيميل', 'Email', { type: 'email', required: true }),
      ]),
      step('القرار والفريق', 'Decision and team', [
        radio('role', 'ما منصبك؟', 'What is your role?', [['المؤسس أو المدير التنفيذي', 'Founder or executive director'], ['المدير العام', 'General manager'], ['مدير برنامج أو إدارة', 'Programme or department manager'], ['موظف', 'Staff member']], { required: true }),
        radio('approver', 'من يعتمد شراء الخدمات التقنية عندكم؟', 'Who approves buying technology services at your organization?', [['أنا', 'Me'], ['مديري المباشر', 'My direct manager'], ['مجلس الإدارة', 'The board'], ['لا أعرف', 'I don’t know']], { required: true }),
        text('exec_name', 'الشخص التنفيذي المسؤول عن البرنامج: الاسم', 'Executive lead for the programme: name', { required: true, half: true }),
        text('exec_title', 'المسمى الوظيفي', 'Job title', { required: true, half: true }),
        text('exec_phone', 'رقم الواتساب', 'WhatsApp number', { type: 'tel', required: true, half: true }),
        text('exec_email', 'الإيميل', 'Email', { type: 'email', half: true }),
        text('coord', 'اسم ومنصب المنسق الداخلي (إذا كان غير الشخص التنفيذي)', 'Internal coordinator’s name and role (if not the executive lead)'),
      ]),
      step('المشكلة والأثر المتوقع', 'Problem and expected impact', [
        radio('focus', 'أي مشكلة تريدون أن يحلها العقل الذكي أولاً؟', 'Which problem should the smart brain solve first?', [
          ['إعداد تقارير المانحين', 'Preparing donor reports'], ['إدارة التقارير', 'Managing reports'], ['تسريع الاستجابة', 'Faster response'],
          ['تسريع الإغلاقات المحاسبية', 'Faster accounting closes'], ['عرض الأثر إعلامياً', 'Showing impact in the media'], ['فعالية الاستراتيجية', 'Strategy effectiveness'],
          ['كتابة مقترحات المنح', 'Writing grant proposals'], ['الرد على استفسارات المستفيدين', 'Answering beneficiaries’ questions'], ['تأهيل الموظفين الجدد', 'Onboarding new staff'],
          ['البحث في السياسات والإجراءات', 'Searching policies and procedures'], ['أخرى', 'Other'],
        ], { required: true }),
        area('problem', 'ما المشكلة الواحدة التي تريدون حلّها بالذكاء الاصطناعي؟ وكم تكلّفكم اليوم من وقت أو مال؟ صفها في 3 أسطر بمثال حقيقي', 'What is the one problem you want to solve with AI, and what does it cost you today in time or money? Describe it in 3 lines with a real example', { required: true }),
        radio('hours', 'كم ساعة أسبوعياً تستهلك هذه المشكلة من فريقكم؟', 'How many hours a week does this problem take from your team?', [['أقل من 5', 'Less than 5'], ['5–15', '5–15'], ['15–40', '15–40'], ['أكثر من 40', 'More than 40']]),
        area('kpi', 'كيف ستعرفون أن التجربة نجحت؟ اكتب مؤشراً رقمياً (مثال: تقليل زمن إعداد التقرير من 4 أيام إلى يوم)', 'How will you know the pilot worked? Write a measurable indicator (e.g. cutting report preparation from 4 days to 1)'),
        area('risk', 'ماذا يحدث إذا لم تُحل هذه المشكلة خلال 6 أشهر؟', 'What happens if this problem isn’t solved within 6 months?'),
      ]),
      step('الجاهزية الرقمية', 'Digital readiness', [
        radio('ai', 'أي وصف ينطبق على مؤسستك؟', 'Which description fits your organization?', [['لا يستخدم موظفونا الذكاء الاصطناعي', 'Our staff don’t use AI'], ['يستخدمه بعضهم فردياً', 'Some use it individually'], ['نستخدمه كفريق ونريد حوكمته', 'We use it as a team and want to govern it']], { required: true }),
        radio('knowledge', 'أين توجد معرفة مؤسستكم اليوم؟', 'Where does your organization’s knowledge live today?', [
          ['في رؤوس الموظفين فقط', 'Only in staff members’ heads'], ['رسائل واتساب وبريد متفرقة', 'Scattered WhatsApp messages and emails'], ['ملفات متناثرة على الأجهزة', 'Files scattered across devices'],
          ['مجلد مشترك (Drive أو SharePoint) غير منظم', 'A shared folder (Drive or SharePoint), not organized'], ['مجلد مشترك منظم ومحدث', 'An organized, up-to-date shared folder'],
          ['نظام مركزي (CRM أو Notion أو قاعدة معرفة) مع مسؤول عن تحديثه', 'A central system (CRM, Notion or a knowledge base) with someone responsible for updating it'],
        ], { required: true }),
        checks('data', 'ما البيانات والتقارير السابقة المتوفرة لديكم؟ (اختر كل ما ينطبق)', 'Which data and past reports do you have? (choose all that apply)', [
          ['تقارير مانحين', 'Donor reports'], ['مقترحات مشاريع', 'Project proposals'], ['أدلة إجراءات', 'Procedure manuals'], ['بيانات مستفيدين (Excel أو Kobo)', 'Beneficiary data (Excel or Kobo)'],
          ['تقييمات', 'Evaluations'], ['عروض', 'Presentations'], ['موقع إلكتروني', 'Website'], ['أخرى', 'Other'],
        ]),
        radio('ai_use', 'ما مستوى استخدامكم لأدوات الذكاء الاصطناعي (مثل ChatGPT وClaude) في العمل؟', 'How much do you use AI tools (such as ChatGPT and Claude) at work?', [
          ['لا نستخدمها', 'We don’t use them'], ['نفكر في استخدامها', 'We’re thinking about it'], ['أفراد يجربون', 'Individuals are experimenting'],
          ['نختبرها في فريق', 'We’re testing them in a team'], ['نطبقها بشكل رسمي', 'We use them officially'], ['جزء من العمل اليومي', 'Part of our daily work'],
        ]),
        radio('sensitive', 'هل توجد بيانات حساسة يجب استبعادها (بيانات مستفيدين، مرضى، أطفال، مالية)؟', 'Is there sensitive data that must be excluded (beneficiary, patient, children’s or financial data)?', YES_NO),
        text('sensitive_what', 'إذا نعم، اذكرها', 'If yes, tell us which'),
      ]),
      step('التمويل والتوسع', 'Funding and scale-up', [
        area('grants', 'ما المنح التي حصلتم عليها خلال آخر سنتين؟ (الممول، المدة)', 'Which grants have you received in the last two years? (funder, duration)', { required: true }),
        radio('budget_line', 'هل يمكنكم إدراج تكاليف التقنية والذكاء الاصطناعي في مقترحات المنح القادمة؟', 'Can you include technology and AI costs in your upcoming grant proposals?', [['نعم، وسبق أن فعلنا', 'Yes, and we have before'], ['ممكن', 'Possibly'], ['لا يسمح ممولونا بذلك', 'Our funders don’t allow it']]),
        radio('budget', 'هل لديكم ميزانية للتحول الرقمي أو الذكاء الاصطناعي خلال 12 شهراً؟', 'Do you have a budget for digital transformation or AI in the next 12 months?', [
          ['لا', 'No'], ['لم تحدد بعد', 'Not decided yet'], ['أقل من 3,000 دولار', 'Under $3,000'], ['3,000–10,000 دولار', '$3,000–10,000'], ['10,000–30,000 دولار', '$10,000–30,000'], ['أكثر من 30,000 دولار', 'Over $30,000'],
        ]),
        radio('next', 'إذا حققت التجربة المؤشر الذي كتبته، ما الخطوة المتوقعة؟', 'If the pilot hits the indicator you wrote, what is the likely next step?', [['نكتفي بالتجربة', 'We stop at the pilot'], ['نوسعها في البرنامج نفسه', 'We expand it within the same programme'], ['ننقلها لبرامج أو إدارات أخرى', 'We roll it out to other programmes or departments']]),
        radio('start', 'متى يمكنكم البدء؟', 'When could you start?', [['خلال أسبوعين', 'Within two weeks'], ['خلال شهر', 'Within a month'], ['بعد شهر', 'In more than a month']]),
      ]),
      step('الالتزام والتأكيدات', 'Commitment', [
        checks('confirm', 'تأكيدات (ضع علامة على كل ما توافق عليه)', 'Confirmations (tick everything you agree to)', [
          ['الالتزام بالساعات الـ 12', 'Committing to the 12 hours'], ['توفر الجهاز والإنترنت', 'Having a device and internet'],
          ['حضور صاحب القرار لجلسة البداية ويوم العرض', 'The decision-maker attending the first session and demo day'], ['تسليم الملفات خلال 5 أيام عمل من القبول', 'Sharing the files within 5 working days of acceptance'],
          ['استخدام 5 موظفين للعقل الذكي أسبوعين وتقديم ملاحظاتهم', '5 staff using the smart brain for two weeks and sharing feedback'],
          ['الموافقة على نشر النتائج كدراسة حالة', 'Agreeing to publish the results as a case study'],
          ['الموافقة على التصوير وتسجيل شهادة فيديو قصيرة إذا تحقق المؤشر', 'Agreeing to filming and a short video testimonial if the indicator is met'],
        ], { required: true }),
        radio('publish', 'كيف تفضلون نشر دراسة الحالة؟', 'How would you prefer the case study to be published?', [['باسم المؤسسة', 'With the organization’s name'], ['بدون اسم', 'Without the name']]),
        area('why', 'لماذا يجب أن نختاركم من بين المتقدمين؟ (سطران فقط)', 'Why should we choose you among the applicants? (two lines only)'),
        text('video', 'اختياري: رابط فيديو دقيقة واحدة من صاحب القرار يشرح المشكلة', 'Optional: a link to a one-minute video of the decision-maker explaining the problem'),
      ]),
    ],
    labels: {
      next: L('التالي', 'Next'), back: L('→ رجوع', '← Back'), step: L('الخطوة', 'Step'), of: L('من', 'of'),
      required: L('أكمل الحقول المطلوبة (*) للمتابعة', 'Complete the required fields (*) to continue'),
    },
    submit: L('أرسل طلب مؤسستي', 'Send my organization’s application'),
    success: T('وصلنا طلب مؤسستك. نعلن النتائج في [موعد إعلان النتائج]، وكل المتقدمين مدعوون لجلسة تعريفية جماعية عن الذكاء الاصطناعي للمؤسسات',
      'We’ve received your organization’s application. Results will be announced on [results date], and every applicant is invited to a group introductory session on AI for organizations'),
    gateFail: T('شكراً لاهتمامكم. شروط هذه الدورة لا تنطبق على مؤسستكم الآن، ويسعدنا أن نبدأ معكم بجلسة تشخيص مجانية',
      'Thank you for your interest. This round’s conditions don’t fit your organization yet, and we’d be glad to start with a free diagnosis session'),
    gateLink: { label: L('احجز جلسة التشخيص المجانية', 'Book the free diagnosis session'), href: '/contact/#book' },
    previewNote: L('نسخة معاينة: النموذج لا يرسل شيئاً بعد', 'Preview: the form doesn’t send anything yet'),
  };
}

// ═════════════════════════ the accelerator page and the links to it ═════════════════════════
export const ACC_OFFER = () => ({
  id: ACC_OFFER_ID, page: 'accelerator', type: 'offerSection', hidden: false, data: {
    kicker: L('منحة العقل الذكي', 'The Smart Brain Grant'),
    title: L('5 مقاعد ممولة بالكامل في هذه الدورة', '5 fully funded places this round'),
    lead: T('شروط الأهلية، ومعايير الاختيار، والمراحل، واستمارة التقديم كاملة في صفحة المنحة', 'Eligibility, selection criteria, stages and the full application form are on the grant page'),
    cta: { label: L('تحقّق من الشروط وقدّم طلبك', 'Check the conditions and apply'), href: GRANT },
    note: L(`آخر موعد للتقديم: ${DEADLINE}`, `Application deadline: ${DEADLINE}`),
  },
});
/** the accelerator page's old eligibility, criteria, stages and form: now on the grant page */
export const ACC_HIDE = ['kv31h', 'kv31i', 'kv31j', 'kv31k'];
export const LINKS = [['/accelerator/#apply', GRANT + '#apply'], ['/accelerator/#eligibility', GRANT + '#eligibility']];

/** [section id, path to a {ar,en} text, old ar, new {ar,en}] — changed only while it still holds the old Arabic */
export const TEXTS = [
  ['kv31e', ['lead'], 'نختار 5 مؤسسات أهلية وإغاثية وتنموية، ونعمل مع فريق كل منها على مشكلة حقيقية واحدة، تنتهي بخارطة طريق مكتوبة ونتيجة مقاسة قبل البرنامج وبعده. بلا رسوم، وبلا التزام بالشراء بعده',
    { ar: 'نختار 5 مؤسسات، ونبني مع فريق كل منها عقلاً ذكياً يجمع معرفة المؤسسة وتقاريرها ويجيب الفريق فوراً، على مشكلة حقيقية واحدة بمؤشر نجاح مقاس قبل البرنامج وبعده. بلا رسوم، وبلا التزام بالشراء بعده',
      en: 'We choose 5 organizations and, with each team, build a smart brain that brings together the organization’s knowledge and reports and answers the team instantly, on one real problem with a success measure taken before and after. No fees, and no obligation to buy afterwards' }],
  ['kv3offer', ['lead'], 'برنامج 12 ساعة لـ 20 موظفاً من مؤسستك، يبدأ بجلستي تشخيص وينتهي بخارطة طريق مكتوبة للتحول بالذكاء الاصطناعي. المقاعد للمؤسسات التي تنطبق عليها شروط الأهلية',
    { ar: '12 ساعة عمل مجانية نبني فيها مع فريقك عقلاً ذكياً يجمع معرفة مؤسستك ويجيب فريقك فوراً، على مشكلة حقيقية واحدة. المقاعد للمؤسسات التي تنطبق عليها شروط الأهلية',
      en: '12 free working hours in which we build, with your team, a smart brain that brings together your organization’s knowledge and answers your team instantly, on one real problem. Places are for organizations that meet the eligibility conditions' }],
];
/** [section id, path to a list of {ar,en}, old ar list, new [ar,en] list] — the whole list, only while it is the old one */
export const LISTS = [
  ['kv31g', ['items'], ['جلستا تشخيص مع القيادة والفريق', 'خارطة طريق مكتوبة للتحول بالذكاء الاصطناعي', 'برنامج تدريبي من 12 ساعة على مشكلة المؤسسة نفسها', 'تهيئة الأدوات ودعم بعد التطبيق', 'قياس قبل وبعد، تستخدمه المؤسسة في تقاريرها للممولين'], [
    ['مؤشر نجاح قبل وبعد، نتفق عليه من أول جلسة', 'A before-and-after success measure, agreed in the first session'],
    ['قاعدة معرفة منظمة من ملفات مؤسستك وتقاريرها', 'An organized knowledge base built from your files and reports'],
    ['عقل ذكي يعمل فعلياً على حالة استخدام واحدة', 'A smart brain that actually works on one use case'],
    ['فريق مدرَّب: 5 موظفين يستخدمونه في عملهم', 'A trained team: 5 staff using it in their work'],
    ['تقرير أثر قبل وبعد، وخطة للتوسع', 'A before-and-after impact report and a plan to scale'],
  ], 't'],
];
/** the Programs page's first step («ابدأ: المسرّعة الذكية للمؤسسات», item id "start") */
const START_INCLUDES_OLD = ['جلستا تشخيص مجانيتان', 'خارطة طريق مكتوبة للتحول', 'برنامج تدريبي من 12 ساعة لـ 20 موظفاً', 'التهيئة والدعم'];
const START_INCLUDES_NEW = [['تشخيص وتحديد حالة الاستخدام', 'Diagnosis and choosing the use case'], ['قاعدة معرفة منظمة', 'An organized knowledge base'], ['عقل ذكي يعمل على حالة واحدة', 'A smart brain working on one use case'], ['تدريب الفريق وتقرير أثر قبل وبعد', 'Team training and a before-and-after impact report']];
const START_GRANT_OLD = '5 مقاعد ممولة فقط في هذه الدورة، للمؤسسات المسجلة التي عمرها سنتان فأكثر وحصلت على منحة خلال آخر سنتين';
const START_GRANT_NEW = { ar: '5 مقاعد ممولة فقط في هذه الدورة، للمؤسسات المسجلة منذ سنة على الأقل وفيها 5 موظفين فأكثر', en: 'Only 5 funded places this round, for organizations registered for at least a year with 5 or more staff' };

export const NAV_CHILDREN = [
  { _key: 'kn29acc', _type: 'navChild', href: '/accelerator/', label: L('عن المسرّعة', 'About the accelerator') },
  { _key: 'kn29grant', _type: 'navChild', href: GRANT, label: L('منحة العقل الذكي', 'Smart Brain Grant') },
];
export const GRANT_META = {
  title: L('منحة العقل الذكي للمؤسسات', 'The Smart Brain Grant for organizations'),
  description: T('12 ساعة عمل مجانية لـ 5 مؤسسات فقط: نبني عقلاً ذكياً يجمع معرفة مؤسستك وتقاريرها ويجيب فريقك فوراً. الشروط والمعايير واستمارة التقديم',
    '12 free working hours for just 5 organizations: we build a smart brain that brings together your organization’s knowledge and reports and answers your team instantly. Conditions, criteria and the application form'),
};

// ═════════════════════════ the pure change ═════════════════════════
const at = (root, path) => path.reduce((o, k) => (o == null ? o : o[k]), root);
const arOf = (v) => (v && typeof v === 'object' ? String(v.ar ?? '') : '');

/** Every link written as one of LINKS' old addresses, anywhere in the content. */
function relink(node, where, changes) {
  if (Array.isArray(node)) { node.forEach((v) => relink(v, where, changes)); return; }
  if (!node || typeof node !== 'object') return;
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (typeof v === 'string') {
      const hit = LINKS.find(([a]) => v === a);
      if (hit) { changes.push({ where, field: k, from: v, to: hit[1] }); node[k] = hit[1]; }
    } else relink(v, where, changes);
  }
}

/** Fills English: a localeString/localeText whose Arabic is real Arabic and whose English is empty or a copy of it. */
function english(node, where, changes, missing) {
  if (Array.isArray(node)) { node.forEach((v) => english(v, where, changes, missing)); return; }
  if (!node || typeof node !== 'object') return;
  if ((node._type === 'localeString' || node._type === 'localeText') && typeof node.ar === 'string' && /[؀-ۿ]/.test(node.ar)) {
    const en = typeof node.en === 'string' ? node.en : '';
    // empty, a copy of the Arabic, or Arabic left over from an older wording (no Latin letters at all)
    const stale = /[؀-ۿ]/.test(en) && !/[A-Za-z]/.test(en);
    if (!en.trim() || en.trim() === node.ar.trim() || stale) {
      const t = translate(node.ar);
      if (t != null) { changes.push({ where, field: 'en', from: en, to: t, en: true }); node.en = t; }
      else missing.add(node.ar);
    }
    return;
  }
  for (const v of Object.values(node)) english(v, where, changes, missing);
}

/** { content, changes, missing } — idempotent (a second run reports no changes). */
export function patch(content, depts = [], rowData = null) {
  const c = clone(content ?? {});
  c.settings = c.settings ?? {};
  c.sections = c.sections ?? [];
  const changes = [];
  const missing = new Set();
  const where = (s) => `${s.page || 'home'}/${s.type} ${s.id}`;
  const byId = (id) => c.sections.find((s) => s.id === id);

  // 1. the grant page — only when it has no sections yet (an admin edit or delete afterwards is never undone)
  if (!c.sections.some((s) => s.page === 'grant')) {
    const g = grantSections();
    c.sections.push(...g);
    changes.push({ where: 'grant', field: 'sections', from: null, to: `${g.length} new sections (${g.map((s) => s.type).join(', ')})` });
  }

  // 2. the accelerator page: the strip to the grant, in place of the old eligibility/criteria/stages/form (same run only)
  if (!byId(ACC_OFFER_ID) && c.sections.some((s) => s.page === 'accelerator')) {
    const accIdx = c.sections.map((s, i) => [s, i]).filter(([s]) => s.page === 'accelerator');
    const outputs = accIdx.find(([s]) => s.id === 'kv31g');
    const at_ = outputs ? outputs[1] + 1 : accIdx[accIdx.length - 1][1] + 1;
    c.sections.splice(at_, 0, ACC_OFFER());
    changes.push({ where: `accelerator/offerSection ${ACC_OFFER_ID}`, field: 'section', from: null, to: 'new: the strip to the grant page' });
    for (const id of ACC_HIDE) {
      const s = byId(id);
      if (s && !s.hidden) { s.hidden = true; changes.push({ where: where(s), field: 'hidden', from: false, to: true }); }
    }
  }

  // 3. texts that describe the accelerator's programme
  for (const [id, path, oldAr, to] of TEXTS) {
    const s = byId(id);
    const cur = s && at(s.data, path);
    if (cur && typeof cur === 'object' && cur.ar === oldAr) {
      changes.push({ where: where(s), field: path.join('.'), from: cur.ar, to: to.ar });
      cur.ar = to.ar; cur.en = to.en;
    }
  }
  for (const [id, path, oldList, newList, prop] of LISTS) {
    const s = byId(id);
    const list = s && at(s.data, path);
    if (Array.isArray(list) && same(list.map((x) => arOf(x[prop])), oldList)) {
      changes.push({ where: where(s), field: path.join('.'), from: oldList, to: newList.map((x) => x[0]) });
      list.forEach((x, i) => { x[prop] = { ...x[prop], ar: newList[i][0], en: newList[i][1] }; });
    }
  }
  for (const s of c.sections.filter((x) => x.type === 'programsSection')) {
    for (const it of Array.isArray(s.data?.items) ? s.data.items : []) {
      if (it?.id !== 'start') continue;
      if (Array.isArray(it.includes) && same(it.includes.map(arOf), START_INCLUDES_OLD)) {
        changes.push({ where: where(s), field: 'items[start].includes', from: START_INCLUDES_OLD, to: START_INCLUDES_NEW.map((x) => x[0]) });
        it.includes.forEach((x, i) => { x.ar = START_INCLUDES_NEW[i][0]; x.en = START_INCLUDES_NEW[i][1]; });
      }
      for (const r of Array.isArray(it.rows) ? it.rows : []) {
        if (r?.v?.ar === START_GRANT_OLD) { changes.push({ where: where(s), field: 'items[start].rows.v', from: START_GRANT_OLD, to: START_GRANT_NEW.ar }); r.v.ar = START_GRANT_NEW.ar; r.v.en = START_GRANT_NEW.en; }
      }
    }
  }

  // 4. every link to the old anchors → the grant page
  relink(c.settings, 'settings', changes);
  for (const s of c.sections) relink(s.data, where(s), changes);

  // 5. the menu: «المسرّعة الذكية» opens a dropdown (only while it has none)
  const nav = Array.isArray(c.settings.navLinks) ? c.settings.navLinks : [];
  const acc = nav.find((l) => l?.href === '/accelerator/');
  if (acc && !(Array.isArray(acc.children) && acc.children.length)) {
    acc.children = clone(NAV_CHILDREN);
    changes.push({ where: 'settings', field: 'navLinks[/accelerator/].children', from: null, to: NAV_CHILDREN.map((x) => x.label.ar) });
  }

  // 6. the grant page's Google title and description (only while empty)
  c.settings.pageMeta = c.settings.pageMeta ?? {};
  const pm = c.settings.pageMeta.grant ?? {};
  if (!arOf(pm.title) && !arOf(pm.description)) {
    c.settings.pageMeta.grant = { ...pm, ...clone(GRANT_META) };
    changes.push({ where: 'settings', field: 'pageMeta.grant', from: null, to: GRANT_META.title.ar });
  }

  // 6b. the five department pages (programs/<slug>/): their text becomes admin sections («صفحة قسم»), one each, written
  //     from the bundled text — only for a department that has no such section yet (an admin edit or delete is never undone)
  for (const d of rowData ? depts : []) {
    if (c.sections.some((s) => s.type === 'departmentPage' && s.data?.anchor === d.slug)) continue;
    const row = { id: 'k29dept-' + d.slug, page: 'services', type: 'departmentPage', hidden: false, data: rowData(d, key) };
    c.sections.push(row);
    changes.push({ where: 'services', field: 'departmentPage ' + d.slug, from: null, to: 'new section «صفحة قسم»: ' + d.name.ar });
  }

  // 6c. home: «نماذج حيّة بنيناها…» (productsSection) sat dark right under the dark client-opinions band — the user asked
  //     (Nov 29, 9:46 PM) for a light background there. Light band with a faint brand-purple tint; only while it is still the
  //     dark band with no colour of its own (an admin choice is never overwritten).
  for (const s of c.sections.filter((x) => x.type === 'productsSection' && (x.page || 'home') === 'home')) {
    const d = s.data?.design && typeof s.data.design === 'object' ? s.data.design : {};
    if (d.tone !== 'dark' || d.bg) continue;
    s.data.design = { ...d, tone: 'light', bg: '#F6F3FA' };
    changes.push({ where: where(s), field: 'design', from: 'tone dark', to: 'tone light, bg #F6F3FA' });
  }

  // 7. English for everything else
  english(c.settings, 'settings', changes, missing);
  for (const s of c.sections) english(s.data, where(s), changes, missing);

  return { content: c, changes, missing: [...missing] };
}

// ═════════════════════════ the database ═════════════════════════
async function main() {
  const apply = process.argv.includes('--apply');
  const url = process.env.DATABASE_URL;
  if (!url) { console.log('content-nov29: no DATABASE_URL — add it to .env.local (Neon → Connection string) and run with --env-file=.env.local'); return; }
  const { default: pg } = await import('pg');
  const { pgSsl } = await import('./db-ssl.mjs');
  const client = new pg.Client({ connectionString: url, ssl: pgSsl(url) });
  try {
    await client.connect();
    await client.query('BEGIN');
    const s = await client.query('SELECT data FROM site_v2_settings WHERE id = 1');
    const rows = await client.query('SELECT id, page, type, hidden, data FROM site_v2_sections ORDER BY position');
    const before = { settings: s.rows[0]?.data ?? {}, sections: rows.rows.map((r) => ({ id: r.id, type: r.type, hidden: r.hidden, data: r.data, page: r.page })) };
    if (!before.sections.length) { await client.query('ROLLBACK'); console.log('content-nov29: no content in site_v2_sections — skipped'); return; }
    const { content, changes, missing } = patch(before, ...(await loadDepartments()));
    const draft = await client.query('SELECT data FROM site_v2_drafts WHERE id = 1');
    const dp = draft.rows[0] ? patch(draft.rows[0].data) : null;
    const nEn = changes.filter((x) => x.en).length;
    console.log(`content-nov29: ${changes.length} change(s) to the published content (${nEn} English texts filled)` + (dp ? `, ${dp.changes.length} to the unpublished draft` : ', no draft'));
    for (const ch of changes.filter((x) => !x.en)) console.log(`- ${ch.where} · ${ch.field}\n    was: ${JSON.stringify(ch.from)}\n    now: ${JSON.stringify(ch.to)}`);
    if (process.argv.includes('--verbose')) for (const ch of changes.filter((x) => x.en)) console.log(`  EN ${ch.where}: ${JSON.stringify(ch.to)}`);
    if (missing.length) {
      console.log(`\ncontent-nov29: ${missing.length} Arabic text(s) without an English translation yet (they keep showing the Arabic on /en/ — add them to scripts/content-nov29-en.mjs):`);
      for (const m of missing) console.log('  · ' + JSON.stringify(m));
    }
    if (!apply || (!changes.length && !(dp && dp.changes.length))) {
      await client.query('ROLLBACK');
      console.log(apply ? 'content-nov29: already applied — nothing to do' : '\ncontent-nov29: dry run — nothing written (add --apply)');
      return;
    }
    if (changes.length) {
      await client.query('INSERT INTO site_v2_versions (user_email, action, detail, snapshot) VALUES ($1, $2, $3, $4)',
        ['content-script', 'content', `منحة العقل الذكي + الموقع بالإنجليزي (29 نوفمبر): ${changes.length} تعديل`, JSON.stringify(before)]);
      if (!same(before.settings, content.settings)) await client.query('UPDATE site_v2_settings SET data = $1, updated_at = now() WHERE id = 1', [JSON.stringify(content.settings)]);
      // the admin's own way: the list order is the position (store.ts)
      const old = new Map(before.sections.map((x, i) => [x.id, { ...x, position: i }]));
      for (const [i, x] of content.sections.entries()) {
        const o = old.get(x.id);
        if (!o) await client.query('INSERT INTO site_v2_sections (id, page, type, position, hidden, data) VALUES ($1, $2, $3, $4, $5, $6)', [x.id, x.page, x.type, i, !!x.hidden, JSON.stringify(x.data)]);
        else if (o.position !== i || !!o.hidden !== !!x.hidden || !same(o.data, x.data)) {
          await client.query('UPDATE site_v2_sections SET position = $2, hidden = $3, data = $4, updated_at = now() WHERE id = $1', [x.id, i, !!x.hidden, JSON.stringify(x.data)]);
        }
      }
    }
    if (dp && dp.changes.length) await client.query('UPDATE site_v2_drafts SET data = $1 WHERE id = 1', [JSON.stringify(dp.content)]);
    await client.query('COMMIT');
    console.log('content-nov29: applied (the previous content is in «السجل»). Live within the hour (the pages refresh hourly), or at once on the next deploy or «نشر» in the admin.');
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('content-nov29: NOT APPLIED:', e.message);
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => {});
  }
}

export { EN };
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
