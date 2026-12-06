// Building blocks for the Dec 6, 2026 content (scripts/content-dec06.mjs): the shapes the site stores.
let n = 0;
export const key = (p = 'k') => `kd6${p}${(++n).toString(36)}`;
export const L = (ar, en) => ({ _type: 'localeString', ar, en });
export const T = (ar, en) => ({ _type: 'localeText', ar, en });
export const row = (k, kE, v, vE) => ({ _key: key('r'), _type: 'row', k: L(k, kE), v: T(v, vE) });
export const card = (o) => ({ _key: key('c'), _type: 'card', ...o });
export const btn = (ar, en, href) => ({ _key: key('b'), _type: 'button', label: L(ar, en), href });
export const sec = (page, id, type, data, hidden = false) => ({ id, page, type, hidden, data });
export const faq = (page, id, eyebrow, title, qa) => sec(page, id, 'faqSection', {
  ownText: true, eyebrow, title,
  items: qa.map(([q, a, qE, aE]) => ({ _key: key('q'), _type: 'faqItem', q: L(q, qE), a: T(a, aE) })),
});
export const band = (page, id, title, titleE, lead, leadE, extra = {}) => sec(page, id, 'ctaBandSection', {
  title: title.map((t, i) => L(t, titleE[i])), lead: T(lead, leadE), ...extra,
});
export const stats = (page, id, title, items, hidden = false) => sec(page, id, 'statsSection', {
  title, placeholder4: false,
  items: items.map(([v, vE, l, lE]) => ({ _key: key('s'), _type: 'stat', v: L(v, vE), l: L(l, lE), src: 'none' })),
}, hidden);
export const video = (link, t, tE, extra = {}) => ({ _key: key('v'), _type: 'video', link, t: L(t, tE), ...extra });

// shared wording and links
export const BOOK = '/contact/#book';
export const DIAG = 'احجز جلسة التشخيص المجانية';
export const DIAG_EN = 'Book the free diagnosis session';
export const FREE = 'احجز جلسة مجانية';
export const FREE_EN = 'Book a free session';
export const WA = 'أو تحدّث معنا على واتساب';
export const WA_EN = 'Or talk to us on WhatsApp';
export const WA_LINK = 'https://wa.me/970567006999';
export const MAIL = 'mailto:info@clearupagency.com';
export const DEADLINE = '21/1/2027';
// «للأسف لا مؤسساتنا ولا وزاراتنا مستعدين للتحول بالذكاء الاصطناعي» — ClearUp's Instagram post (the AI page, the grant)
export const IG_NOT_READY = 'https://www.instagram.com/p/DgS3T99x5d8/';
// the three Empower Her trainees' videos (Google Drive, from «ClearUp_EmpowerHer_Program_AR»)
export const HER_VIDEOS = [
  'https://drive.google.com/file/d/1XfDijAiLybzQ3LkoMPmFPdr2Sri-sBOp/view',
  'https://drive.google.com/file/d/1a0R-TW9t9ZwTm4e5yCPrmyXOi73IsLPs/view',
  'https://drive.google.com/file/d/1Lj5iDxrWsQ3o6owOGlpzDtJ4oTS4acRw/view',
];
// the same four figures as Home's «بالأرقام» (so the numbers are one across the site)
export const SITE_STATS = [
  ['+1,200', '1,200+', 'ساعة تدريب واستشارة للفرق والمؤسسات', 'hours of training and consulting for teams and organizations'],
  ['+70', '70+', 'شاباً وشابة دُرّبوا من الفكرة حتى الإطلاق في السوق', 'young women and men trained from idea to market launch'],
  ['164%', '164%', 'نمو في إيرادات النون (خلال 3 أشهر)', 'revenue growth for Al-Noon (in 3 months)'],
  ['+40', '40+', 'مؤسسة وعلامة تجارية عملنا معها منذ 2023', 'organizations and brands we’ve worked with since 2023'],
];
