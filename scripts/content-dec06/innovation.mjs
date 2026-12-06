// «بناء قسم الابتكار للمؤسسات» — /programs/innovation-department/ (the content file «صفحة بناء قسم الابتكار», Dec 5, 2026)
import { L, T, card, row, btn, sec, faq, band, stats, video, FREE, FREE_EN, BOOK, SITE_STATS } from './lib.mjs';

export const META = {
  title: L('بناء قسم الابتكار للمؤسسات: فريق وأدوات ونتائج في 12 أسبوعاً', 'Building an innovation department: a team, tools and results in 12 weeks'),
  description: L('خدمة ClearUp لبناء قسم ابتكار داخل المؤسسة: تشخيص الجاهزية، وتصميم القسم، وتدريب الفريق على Business Model Canvas وValue Proposition Canvas واختبار الأفكار، ولوحة مؤشرات للإدارة.',
    'ClearUp’s service for building an innovation department inside your organization: a readiness diagnosis, designing the department, training the team on the Business Model Canvas, the Value Proposition Canvas and idea testing, and a dashboard for management.'),
};

export function sections() {
  const P = 'svc-innovation';
  return [
    sec(P, 'kd6in-head', 'landingHeadSection', {
      kicker: L('خدمة بناء قسم الابتكار للمؤسسات', 'Building an innovation department'),
      title: L('نبني داخل مؤسستك قسماً يحوّل الأفكار إلى نمو تقيسه', 'We build a department inside your organization that turns ideas into growth you can measure'),
      lead: T('في 12 أسبوعاً يصبح عندكم فريق يختبر الفكرة مع العميل قبل أن تُصرف عليها الميزانية، ويوقف الضعيف مبكراً، ويكبّر ما يثبت أنه يبيع',
        'In 12 weeks you have a team that tests an idea with customers before the budget is spent on it, stops the weak ones early, and scales what proves it sells'),
      buttons: [btn(FREE, FREE_EN, BOOK), btn('الأدوات التي نستخدمها', 'The tools we use', '#tools')],
    }),
    sec(P, 'kd6in-change', 'cardsSection', {
      eyebrow: L('ما الذي يتغيّر', 'What changes'),
      title: L('بعد 12 أسبوعاً، هذا ما يبقى في مؤسستك', 'After 12 weeks, this is what stays in your organization'),
      variant: 'check', min: 260,
      items: [
        ['فريق ابتكار بأدوار واضحة', 'من يقترح، ومن يختبر، ومن يقرر. ووقت وميزانية محميان لا يأكلهما العمل اليومي', 'An innovation team with clear roles', 'Who proposes, who tests and who decides. And protected time and budget that daily work can’t eat up'],
        ['قرارات مبنية على دليل', 'كل فكرة تُحسم بما فعله العملاء في التجربة، لا برأي الأعلى رتبة في الاجتماع', 'Decisions based on evidence', 'Every idea is settled by what customers did in the test, not by the opinion of the most senior person in the room'],
        ['راهن كبيراً واختبر صغيراً', 'الفكرة الضعيفة تتوقف بعد أسابيع وبتكلفة تجربة، لا بعد سنة وبتكلفة مشروع كامل', 'Bet big, test small', 'A weak idea stops after weeks at the cost of a test, not after a year at the cost of a whole project'],
        ['أول خدمة أو منتج مختبر في السوق', 'عملاء دفعوا أو سجّلوا أو طلبوا، قبل أن تبنوا النسخة الكاملة', 'Your first service or product tested in the market', 'Customers who paid, signed up or ordered, before you build the full version'],
        ['لوحة مؤشرات أمام الإدارة', 'كم فكرة اختُبرت، وكم توقفت، وكم كلّفت كل تجربة، وكم إيراداً جديداً جاء', 'A dashboard in front of management', 'How many ideas were tested, how many stopped, what each test cost, and how much new revenue came in'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6in-strategy', 'cardsSection', {
      eyebrow: L('الابتكار الاستراتيجي', 'Strategic innovation'),
      title: L('قسم مستقل، تحميه الإدارة العليا', 'An independent department, protected by top management'),
      lead: T('العمل اليومي ناجح لأنه منظّم حول ما يعرفه، ولهذا يخنق الجديد دون قصد: يسحب منه الموارد، ويقيسه بمقاييسه، ويراه تهديداً. لذلك نبني القسم كياناً منفصلاً عن مسار العمل الرئيسي، ونمكّنه مع الإدارة العليا جنباً إلى جنب',
        'Day-to-day work succeeds because it is organized around what it already knows, and that is why it smothers the new without meaning to: it pulls resources away from it, measures it by its own yardsticks and sees it as a threat. So we build the department as an entity separate from the main line of work, and empower it side by side with top management'),
      min: 260,
      items: [
        ['نفكر استراتيجياً قبل أن نختبر', 'نحدد مع القيادة أين ستنافس المؤسسة بعد 3 سنوات، ثم نختار الأفكار التي توصلها إلى هناك. كل مرحلة لها معيار قرار معروف مسبقاً، فلا مفاجآت', 'We think strategically before we test', 'With leadership we decide where the organization will compete in 3 years, then choose the ideas that get it there. Every stage has a decision criterion known in advance, so there are no surprises'],
        ['كيان منفصل، لا فريق جانبي', 'له هيكله وأنظمته ومقاييسه الخاصة، ويرفع تقاريره إلى الإدارة العليا مباشرة', 'A separate entity, not a side team', 'With its own structure, systems and measures, reporting directly to top management'],
        ['موارد محمية', 'ميزانية ووقت وأشخاص مخصصون، لا تسحبهم ضغوط العمل اليومي عند أول أزمة', 'Protected resources', 'Dedicated budget, time and people that the pressure of daily work can’t pull away at the first crisis'],
        ['الإدارة العليا شريك', 'تحدد الاتجاه، وتحسم الخلاف على الموارد، وتفتح للقسم ما تملكه المؤسسة من عملاء وخبرة وعلاقات', 'Top management is a partner', 'It sets the direction, settles disputes over resources, and opens up the organization’s customers, expertise and relationships to the department'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6in-growth', 'cardsSection', {
      eyebrow: L('من نشاط إلى نمو', 'From activity to growth'),
      title: L('ثلاثة أشياء نغيّرها في طريقة عمل مؤسستك', 'Three things we change in the way your organization works'),
      lead: T('مؤسسات كثيرة تعقد ورش أفكار ومسابقات، ثم لا يتحرك رقم الإيرادات. السبب غالباً في واحد من هذه الثلاثة', 'Many organizations hold idea workshops and competitions, and then the revenue figure doesn’t move. The reason is usually one of these three'),
      min: 280,
      items: [
        ['محفظة المشاريع', 'رهانات قليلة وكبيرة على تحسين ما هو قائم', 'رهانات صغيرة كثيرة، والمال يتبع الدليل', 'The project portfolio', 'A few big bets on improving what already exists', 'Many small bets, with money following the evidence'],
        ['برامج الابتكار', 'مبادرات متفرقة لا يربطها هدف', 'مسار واحد من الفكرة إلى السوق، ومعيار قرار في كل مرحلة', 'Innovation programmes', 'Scattered initiatives with no shared goal', 'One path from idea to market, with a decision criterion at every stage'],
        ['ثقافة المؤسسة', 'الابتكار نشاط جانبي بلا صلاحية', 'قيادة تمنحه وقتاً وميزانية، وفريق لا يُعاقب على تجربة لم تنجح', 'The organization’s culture', 'Innovation as a side activity with no authority', 'Leadership that gives it time and budget, and a team that isn’t punished for a test that didn’t work'],
      ].map(([t, b, a, tE, bE, aE]) => card({ t: L(t, tE), rows: [row('قبل', 'Before', b, bE), row('بعد', 'After', a, aE)] })),
    }),
    sec(P, 'kd6in-build', 'cardsSection', {
      eyebrow: L('كيف نبني القسم', 'How we build the department'),
      title: L('12 أسبوعاً من التشخيص إلى أول نتيجة', '12 weeks from diagnosis to the first result'),
      variant: 'numbered', min: 240,
      items: [
        ['الأسبوع 1 و2', 'نشخّص', 'نقيس جاهزيتكم في القيادة والهيكل وطريقة العمل، ونراجع أين ذهب استثماركم في الأفكار آخر 12 شهراً', 'Weeks 1–2', 'We diagnose', 'We measure your readiness in leadership, structure and ways of working, and review where your investment in ideas went over the last 12 months'],
        ['الأسبوع 3 و4', 'نصمّم القسم', 'كيان مستقل يرفع تقاريره للإدارة العليا: الأدوار والصلاحيات والميزانية المحمية، ومتى تكمل الفكرة ومتى تتوقف', 'Weeks 3–4', 'We design the department', 'An independent entity reporting to top management: roles, authority and a protected budget, and when an idea continues and when it stops'],
        ['من الأسبوع 5 إلى 10', 'نختبر مع فريقكم', 'يختار الفريق 3 إلى 5 أفكار ويختبرها مع العملاء بتجارب صغيرة، ونحن معه في كل خطوة', 'Weeks 5–10', 'We test with your team', 'The team picks 3 to 5 ideas and tests them with customers in small experiments, and we’re with them at every step'],
        ['الأسبوع 11 و12', 'نقرر ونسلّم', 'نكمل أو نعدّل أو نوقف. لوحة المؤشرات تعمل، والفريق يقود الدورة التالية وحده', 'Weeks 11–12', 'We decide and hand over', 'Continue, adjust or stop. The dashboard is running, and the team leads the next cycle on its own'],
      ].map(([tag, t, d, tagE, tE, dE]) => card({ tag: L(tag, tagE), t: L(t, tE), d: T(d, dE) })),
      foot: T('بعدها مرافقة اختيارية من 3 إلى 12 شهراً، حتى تصبح الدورات عادة في المؤسسة', 'After that, optional support for 3 to 12 months, until the cycles become a habit in the organization'),
    }),
    // the two videos Mohamed asked for: shown once their links are pasted in the admin («فيديو» → «رابط الفيديو»)
    sec(P, 'kd6in-videos', 'videoSection', {
      eyebrow: L('شاهد', 'Watch'),
      title: L('لماذا يحتاج الابتكار قسماً يحميه؟', 'Why does innovation need a department to protect it?'),
      items: [
        video('', 'Innovation inside your organization is fragile', 'Innovation inside your organization is fragile'),
        video('', 'أول شركة ابتكارية في فلسطين', 'The first innovation company in Palestine'),
      ],
    }),
    sec(P, 'kd6in-tools', 'cardsSection', {
      anchor: 'tools',
      eyebrow: L('أدواتنا', 'Our tools'),
      title: L('الأدوات التي يتدرب عليها فريقك ويبقى يعمل بها', 'The tools your team trains on and keeps working with'),
      lead: T('يتعلمها الفريق على أفكار مؤسستكم أنتم، لا على أمثلة من كتاب', 'The team learns them on your organization’s own ideas, not on textbook examples'),
      min: 240,
      items: [
        ['Business Model Canvas', 'مخطط نموذج العمل', 'كيف تصنع الفكرة قيمة وتجلب المال، على صفحة واحدة', 'Business Model Canvas', 'How the idea creates value and brings in money, on one page'],
        ['Value Proposition Canvas', 'مخطط عرض القيمة', 'نطابق ما تقدمونه مع ما يحتاجه العميل ويدفع مقابله', 'Value Proposition Canvas', 'We match what you offer with what the customer needs and pays for'],
        ['Lean Canvas', 'المخطط الرشيق', 'للأفكار الجديدة كلياً: المشكلة، والحل، وأخطر افتراض', 'Lean Canvas', 'For entirely new ideas: the problem, the solution and the riskiest assumption'],
        ['Assumptions Map', 'خريطة الافتراضات', 'نرتب ما نفترضه حسب أهميته وقلة الدليل عليه، ونختبر الأخطر أولاً', 'Assumptions Map', 'We rank what we assume by importance and lack of evidence, and test the riskiest first'],
        ['Test Card · Learning Card', 'بطاقات الاختبار والتعلّم', 'نكتب التجربة ومعيار نجاحها قبل أن نبدأ، ثم نسجّل ما تعلمناه والقرار', 'Test Card · Learning Card', 'We write the test and its success criterion before we start, then record what we learned and the decision'],
        ['Customer Journey Map', 'رحلة العميل', 'نتتبع العميل من أول احتكاك حتى يعود، ونرى أين نخسره', 'Customer Journey Map', 'We follow the customer from first contact until they come back, and see where we lose them'],
        ['Portfolio Map', 'خريطة المحفظة', 'كل مشاريعكم على خريطة واحدة: ما تستكشفونه، وما تستثمرونه، وما يجب إيقافه', 'Portfolio Map', 'All your projects on one map: what you’re exploring, what you’re investing in, and what should stop'],
        ['Culture Map', 'خريطة الثقافة', 'ما الذي يعيق الابتكار عندكم وما الذي يدفعه، ومن أين نبدأ', 'Culture Map', 'What holds innovation back in your organization, what drives it, and where we start'],
        ['KPI Dashboard', 'لوحة المؤشرات', 'أرقام الابتكار أمام الإدارة كل شهر، في لوحة واحدة', 'KPI Dashboard', 'Innovation figures in front of management every month, on one dashboard'],
      ].map(([tag, t, d, tE, dE]) => card({ tag: L(tag, tag), t: L(t, tE), d: T(d, dE) })),
    }),
    stats(P, 'kd6in-stats', L('ما أنجزناه مع الفرق والمؤسسات', 'What we’ve achieved with teams and organizations'), SITE_STATS),
    sec(P, 'kd6in-work', 'cardsSection', {
      eyebrow: L('من أعمالنا', 'From our work'),
      title: L('فرق درّبناها، وما تغيّر عندها بالأرقام', 'Teams we trained, and what changed for them in numbers'),
      min: 260,
      items: [
        card({ tag: L('شركة حلول رقمية', 'A digital solutions company'), t: L('النون: الإيرادات نمت 164% في 3 أشهر', 'Al-Noon: revenue grew 164% in 3 months'), d: T('درّبنا فريق التسويق والعمليات، وبنينا نظاماً يتتبع الإيرادات والاشتراكات. من 5,181$ إلى 13,671$ شهرياً', 'We trained the marketing and operations team and built a system that tracks revenue and subscriptions. From $5,181 to $13,671 a month'), cta: L('القصة كاملة', 'The full story'), href: '/work/al-noon-digital/' }),
        card({ tag: L('تدريب وريادة أعمال', 'Training & entrepreneurship'), t: L('مساحات: أكثر من 50 مشروعاً انطلق', 'Masahat: more than 50 projects launched'), d: T('درّبنا الطلاب على العقلية الريادية والتسويق، فأطلقوا مشاريعهم خلال 3 إلى 6 أشهر', 'We trained students in the entrepreneurial mindset and marketing, and they launched their projects within 3 to 6 months'), cta: L('القصة كاملة', 'The full story'), href: '/work/masahat/' }),
        card({ tag: L('مع مؤسسة المرقة', 'With Al-Marqa foundation'), t: L('تمكين النساء: من الفكرة إلى أول طلب', 'Empowering women: from idea to first order'), d: T('40 ساعة تدريب لـ30 امرأة على نموذج العمل والتسويق، وحققت إحداهن أول 4 طلبات في أسبوعها الأول', '40 hours of training for 30 women in business models and marketing, and one of them landed her first 4 orders in her first week'), cta: L('القصة كاملة', 'The full story'), href: '/work/women-empowerment-program/' }),
        card({ tag: L('فريقنا', 'Our team'), t: L('فريق صغير بخبرة واسعة', 'A small team with wide experience'), d: T('قادة علامات تجارية سابقون وباحثون ورواد أعمال وتقنيون، عملوا مع شركات اتصالات وتقنية عالمية ومع حاضنات ومسرّعات أعمال', 'Former brand leaders, researchers, entrepreneurs and technologists who have worked with global telecoms and tech companies and with incubators and accelerators'), cta: L('من نحن', 'About us'), href: '/about/' }),
      ],
    }),
    faq(P, 'kd6in-faq', L('أسئلة', 'Questions'), L('أسئلة عن بناء قسم الابتكار', 'Questions about building an innovation department'), [
      ['ما هي خدمة بناء قسم الابتكار للمؤسسات؟', 'خدمة من كلير أب تبني داخل المؤسسة فريقاً وطريقة عمل تختبر الأفكار الجديدة مع العملاء وتحوّل ما ينجح منها إلى نمو: تشخيص الجاهزية، وتصميم القسم بأدواره وميزانيته، وتدريب الفريق على أدوات استراتيجية واختبار الأفكار، ولوحة مؤشرات للإدارة، خلال 12 أسبوعاً',
        'What is the innovation department service?', 'A Clear Up service that builds, inside the organization, a team and a way of working that tests new ideas with customers and turns the ones that work into growth: a readiness diagnosis, designing the department with its roles and budget, training the team on strategy and idea-testing tools, and a dashboard for management, within 12 weeks'],
      ['ما الفرق بين قسم الابتكار وورش الأفكار؟', 'الورشة تنتج أفكاراً. القسم يختبرها مع العملاء، ويوقف ما لا يثبت، ويستثمر في ما يثبت، ويقيس النتيجة بالأرقام كل شهر',
        'What is the difference between an innovation department and idea workshops?', 'A workshop produces ideas. The department tests them with customers, stops what doesn’t hold up, invests in what does, and measures the result in numbers every month'],
      ['ما الأدوات التي تستخدمونها في بناء قسم الابتكار؟', 'مخطط نموذج العمل (Business Model Canvas)، ومخطط عرض القيمة (Value Proposition Canvas)، والمخطط الرشيق (Lean Canvas)، وخريطة الافتراضات، وبطاقات الاختبار والتعلّم، ورحلة العميل، وخريطة المحفظة، وخريطة الثقافة، ولوحة مؤشرات الأداء',
        'Which tools do you use to build the innovation department?', 'The Business Model Canvas, the Value Proposition Canvas, the Lean Canvas, the Assumptions Map, Test and Learning Cards, the Customer Journey Map, the Portfolio Map, the Culture Map and a KPI dashboard'],
      ['لماذا يكون قسم الابتكار مستقلاً عن العمل الرئيسي؟', 'لأن العمل الرئيسي يسحب الموارد نحو ما يجلب الإيراد اليوم، ويقيس الجديد بمقاييس القديم، ويراه تهديداً. القسم المستقل له ميزانيته ومقاييسه، وتدعمه الإدارة العليا مباشرة، فيستفيد من موارد المؤسسة دون أن يخنقه إيقاعها اليومي',
        'Why is the innovation department independent of the core business?', 'Because the core business pulls resources toward what brings in revenue today, measures the new by the old’s yardsticks and sees it as a threat. An independent department has its own budget and measures and is backed directly by top management, so it benefits from the organization’s resources without being smothered by its daily rhythm'],
      ['هل نحتاج إلى توظيف فريق جديد؟', 'في الغالب لا. نبدأ بموظفين من عندكم بجزء محمي من وقتهم، وندربهم أثناء العمل على أفكار مؤسستكم',
        'Do we need to hire a new team?', 'Usually not. We start with your own staff, with a protected share of their time, and train them on the job, on your organization’s ideas'],
      ['كم يستغرق بناء قسم الابتكار؟', '12 أسبوعاً حتى يعمل القسم وتظهر نتائج أول دورة اختبار، ثم مرافقة اختيارية من 3 إلى 12 شهراً حتى يدير الفريق الدورات وحده',
        'How long does it take to build the innovation department?', '12 weeks until the department is running and the results of the first test cycle are in, then optional support for 3 to 12 months until the team runs the cycles on its own'],
      ['كيف تقيس الإدارة نجاح قسم الابتكار؟', 'بلوحة مؤشرات شهرية: عدد الأفكار المختبرة، وعدد ما توقف منها مبكراً، وتكلفة كل تجربة، والإيراد أو التوفير الجديد من الأفكار التي كبرت',
        'How does management measure the department’s success?', 'With a monthly dashboard: the number of ideas tested, how many were stopped early, the cost of each test, and the new revenue or savings from the ideas that grew'],
      ['لمن تناسب هذه الخدمة؟', 'للشركات والمؤسسات التنموية وحاضنات الأعمال ومؤسسات التدريب التي تريد نمواً من خدمات أو منتجات جديدة. نعمل من غزة، ومع المؤسسات خارجها عن بُعد',
        'Who is this service for?', 'Companies, development organizations, business incubators and training institutions that want growth from new services or products. We work from Gaza, and with organizations outside it remotely'],
    ]),
    band(P, 'kd6in-band', ['ابدأ بفكرة واحدة:', 'نختبرها معكم قبل أن تصرفوا عليها'], ['Start with one idea:', 'we test it with you before you spend on it'],
      'جلسة مجانية نراجع فيها أين تذهب أفكار مؤسستكم اليوم، ونحدد أول تجربة', 'A free session where we look at where your organization’s ideas go today, and set the first test',
      { cta: L(FREE, FREE_EN) }),
  ];
}
