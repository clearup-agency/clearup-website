// «المنشآت التجارية» — /sectors/commercial/, the fifth sector (Dec 6, 2026: «منشآت تجارية (جديد)»). No content
// file came for it: written by us from what is already on the site (the Al-Noon and Masahat stories, the services),
// in the shape of the other four sector pages. No figure here that isn't already published on the site.
import { L, T, card, row, btn, sec, faq, band } from './lib.mjs';

export const META = {
  title: L('المنشآت التجارية: مبيعات أكثر وعمليات أخف وفريق جاهز للنمو', 'Businesses: more sales, lighter operations and a team ready to grow'),
  description: L('كلير أب تعمل مع الشركات الصغيرة والمتوسطة والمتاجر في غزة وفلسطين: أتمتة العمليات والمالية بالذكاء الاصطناعي، والتوظيف، والتواجد الرقمي، والتدريب، وبناء قسم الابتكار. مثال: نمو إيرادات النون 164% في 3 أشهر.',
    'Clear Up works with small and medium businesses and shops in Gaza and Palestine: AI automation of operations and finance, recruitment, digital presence, training and building an innovation department. Example: Al-Noon’s revenue grew 164% in 3 months.'),
};

const FOCUS = '/contact/?focus=%D8%A7%D9%84%D9%85%D9%86%D8%B4%D8%A2%D8%AA%20%D8%A7%D9%84%D8%AA%D8%AC%D8%A7%D8%B1%D9%8A%D8%A9#book';

/** the sector's card on «القطاعات» and on Home (the same rows the other four sectors have) */
export const sectorCard = (withProof) => card({
  id: 'commercial',
  t: L('نمو تقيسه في الإيرادات، لا في عدد المنشورات', 'Growth you measure in revenue, not in posts'),
  tag: L('المنشآت التجارية', 'Businesses'),
  rows: [
    row('الألم الأكبر', 'The biggest pain', 'مبيعات تعتمد على جهد صاحب العمل وحده، وعمليات يدوية تستهلك وقت الفريق', 'Sales that rest on the owner’s effort alone, and manual operations that eat the team’s time'),
    row('ماذا نغيّر (مثال)', 'What we change (example)', 'نظام يتتبع الإيرادات والعملاء، وأتمتة المهام المتكررة، وتسويق يُقاس بالمبيعات', 'A system that tracks revenue and customers, automation of repetitive tasks, and marketing measured in sales'),
    row('البرنامج الأقرب', 'The closest programme', 'التحول بالذكاء الاصطناعي، التواجد الرقمي، بناء قسم الابتكار', 'AI transformation, digital presence, an innovation department'),
    ...(withProof ? [row('الدليل', 'The proof', 'النون: نمو الإيرادات 164% في 3 أشهر', 'Al-Noon: revenue up 164% in 3 months')] : []),
  ],
  cta: L('صفحة القطاع', 'Sector page'), href: '/sectors/commercial/',
});

export function sections() {
  const P = 'sector-commercial';
  return [
    sec(P, 'kd6co-head', 'landingHeadSection', {
      kicker: L('المنشآت التجارية', 'Businesses'),
      title: L('نمو تقيسه في الإيرادات، لا في عدد المنشورات', 'Growth you measure in revenue, not in posts'),
      lead: T('نعمل مع الشركات الصغيرة والمتوسطة والمتاجر والمشاريع في غزة وفلسطين على ما يهم صاحب العمل: مبيعات أكثر، ووقت أقل يضيع في العمليات، وفريق جاهز للنمو. نبدأ من أرقام منشأتك، لا من قالب جاهز',
        'We work with small and medium businesses, shops and ventures in Gaza and Palestine on what matters to the owner: more sales, less time lost in operations, and a team ready to grow. We start from your business’s numbers, not from a ready-made template'),
      buttons: [btn('احجز جلسة مجانية', 'Book a free session', FOCUS), btn('شاهد قصة النون', 'See the Al-Noon story', '/work/al-noon-digital/')],
    }),
    sec(P, 'kd6co-change', 'cardsSection', {
      eyebrow: L('من الألم إلى التغيير', 'From pain to change'),
      title: L('المنشآت التجارية: ما الذي نغيّره', 'Businesses: what we change'),
      variant: 'outcome', min: 280,
      items: [
        card({ t: L('الألم الأكبر', 'The biggest pain'), d: T('مبيعات تعتمد على جهد صاحب العمل وحده، وعمليات يدوية تستهلك وقت الفريق، وتسويق لا يُعرف عائده', 'Sales that rest on the owner’s effort alone, manual operations that eat the team’s time, and marketing with no known return') }),
        card({ t: L('ماذا نغيّر', 'What we change'), d: T('نظام يتتبع الإيرادات والعملاء، وأتمتة المهام المتكررة بالذكاء الاصطناعي، وتسويق يُقاس بالمبيعات لا بالإعجابات', 'A system that tracks revenue and customers, AI automation of repetitive tasks, and marketing measured in sales, not likes') }),
        card({ t: L('البرنامج الأقرب', 'The closest programme'), d: T('', ''), chips: [L('التحول بالذكاء الاصطناعي', 'AI transformation'), L('التواجد الرقمي', 'Digital presence'), L('بناء قسم الابتكار', 'Innovation department')] }),
      ],
    }),
    sec(P, 'kd6co-svc', 'cardsSection', {
      eyebrow: L('ما نقدّمه للمنشآت التجارية', 'What we offer businesses'),
      title: L('الخدمات نفسها، بلغة السوق', 'The same services, in the market’s language'),
      variant: 'dept', min: 220,
      items: [
        ['العمليات', 'طلبات العملاء والمخزون والمتابعة في مسار واحد مؤتمت، بدل الدفاتر والواتساب', '/programs/operations/', 'Operations', 'Customer orders, stock and follow-up in one automated flow, instead of notebooks and WhatsApp'],
        ['المالية', 'إيرادات ومصاريف واشتراكات واضحة كل يوم، لا في نهاية الشهر', '/programs/finance/', 'Finance', 'Revenue, expenses and subscriptions clear every day, not at the end of the month'],
        ['التوظيف', 'الشخص المناسب أسرع، بمعايير واضحة وفرز أولي بالذكاء الاصطناعي', '/programs/recruitment/', 'Recruitment', 'The right person, faster, with clear criteria and AI-assisted first screening'],
        ['التواجد الرقمي', 'حضور وهوية وحملات تُقاس بالمبيعات والطلبات', '/programs/digital-presence/', 'Digital presence', 'Presence, identity and campaigns measured in sales and orders'],
        ['التدريب وبناء القدرات', 'فريق يتقن البيع والتسويق والأدوات الرقمية', '/programs/training/', 'Training & capacity building', 'A team skilled in sales, marketing and digital tools'],
        ['بناء قسم الابتكار', 'اختبر المنتج الجديد مع العملاء قبل أن تصرف عليه', '/programs/innovation-department/', 'Innovation department', 'Test the new product with customers before you spend on it'],
      ].map(([t, d, href, tE, dE]) => card({ t: L(t, tE), d: T(d, dE), cta: L('التفاصيل', 'Details'), href })),
    }),
    sec(P, 'kd6co-proof', 'cardsSection', {
      eyebrow: L('من عملنا', 'From our work'),
      title: L('منشآت عملنا معها، وما تغيّر بالأرقام', 'Businesses we worked with, and what changed in numbers'),
      min: 280,
      items: [
        card({ tag: L('شركة حلول رقمية', 'A digital solutions company'), t: L('النون: الإيرادات نمت 164% في 3 أشهر', 'Al-Noon: revenue grew 164% in 3 months'), d: T('درّبنا فريق التسويق والعمليات، وبنينا نظاماً يتتبع الإيرادات والاشتراكات. من 5,181$ إلى 13,671$ شهرياً', 'We trained the marketing and operations team and built a system that tracks revenue and subscriptions. From $5,181 to $13,671 a month'), cta: L('القصة كاملة', 'The full story'), href: '/work/al-noon-digital/' }),
        card({ tag: L('تدريب وريادة أعمال', 'Training & entrepreneurship'), t: L('مساحات: أكثر من 50 مشروعاً انطلق', 'Masahat: more than 50 projects launched'), d: T('درّبنا الطلاب على العقلية الريادية والتسويق، فأطلقوا مشاريعهم خلال 3 إلى 6 أشهر', 'We trained students in the entrepreneurial mindset and marketing, and they launched their projects within 3 to 6 months'), cta: L('القصة كاملة', 'The full story'), href: '/work/masahat/' }),
      ],
      cta: { label: L('كل أعمالنا', 'All our work'), href: '/work/' },
    }),
    faq(P, 'kd6co-faq', L('أسئلة', 'Questions'), L('أسئلة المنشآت التجارية', 'Questions from businesses'), [
      ['هل تعملون مع الشركات والمتاجر أم مع المؤسسات غير الربحية فقط؟', 'مع الاثنين. بدأت كلير أب مع الشركات الصغيرة والمتوسطة، مثل النون ومساحات، وتعمل اليوم أيضاً مع المؤسسات التنموية والتعليمية والإغاثية والصحية',
        'Do you work with companies and shops, or only with non-profits?', 'Both. Clear Up started with small and medium businesses such as Al-Noon and Masahat, and today also works with development, educational, relief and health organizations'],
      ['من أين نبدأ؟', 'من جلسة مجانية نراجع فيها أرقام منشأتك: أين تخسر المبيعات، وأين يضيع وقت الفريق. ثم نبدأ بخطوة واحدة صغيرة ونقيس نتيجتها قبل أن نتوسع',
        'Where do we start?', 'With a free session where we look at your business’s numbers: where you lose sales and where the team’s time goes. Then we start with one small step and measure its result before expanding'],
      ['هل نحتاج فريقاً تقنياً؟', 'لا. نبني الأنظمة وندرّب فريقكم على تشغيلها، وتبقى ملككم بالكامل',
        'Do we need a technical team?', 'No. We build the systems and train your team to run them, and they stay entirely yours'],
      ['هل تعملون مع منشآت خارج غزة؟', 'نعم. فريقنا في غزة، ونعمل مع المنشآت خارجها عن بُعد',
        'Do you work with businesses outside Gaza?', 'Yes. Our team is in Gaza, and we work with businesses outside it remotely'],
    ]),
    band(P, 'kd6co-band', ['ابدأ برقم واحد:', 'أين تخسر منشأتك المبيعات؟'], ['Start with one number:', 'where is your business losing sales?'],
      'جلسة مجانية، تخرج منها بملاحظة مكتوبة وخطوة أولى واضحة، سواء عملت معنا بعدها أم لا', 'A free session that leaves you with a written note and a clear first step, whether or not you work with us afterwards',
      { cta: L('احجز جلسة مجانية', 'Book a free session'), whatsapp: L('أو تحدّث معنا على واتساب', 'Or talk to us on WhatsApp') }),
  ];
}
