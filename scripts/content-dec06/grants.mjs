// The accelerator's two grants (Dec 6, 2026):
//  - «منحة المسرّعة الذكية للمؤسسات» at /accelerator/grant/ (the content file «صفحة منحة المسرعة الذكية»; English from
//    «ClearUp_Smart_Accelerator_Proposal_EN»). It replaces the Nov 29 «منحة العقل الذكي» page: those sections are
//    kept hidden (not deleted), except the application form (#apply), which stays.
//  - «منحة Empower Her» at /accelerator/grants/empower-her/ (the content file «صفحة منحة Empower Her» and
//    «ClearUp_EmpowerHer_Program_AR»).
import { L, T, card, btn, sec, faq, band, stats, video, BOOK, DIAG, DIAG_EN, DEADLINE, IG_NOT_READY, HER_VIDEOS, WA_LINK, MAIL } from './lib.mjs';

export const GRANT_META = {
  title: L('منحة المسرّعة الذكية للمؤسسات: التحول المؤسسي بالذكاء الاصطناعي في 12 ساعة', 'The Smart Accelerator Grant: AI-driven institutional transformation in 12 hours'),
  description: L(`5 منح ممولة بالكامل من كلير أب للمؤسسات التنموية والتعليمية والإغاثية والصحية في فلسطين: فريقكم يبني «عقلاً ذكياً» لمعرفة مؤسستكم ويطبّقه على حالة حقيقية، مع تقرير أثر وخطة توسع. آخر موعد ${DEADLINE}.`,
    `5 grants fully funded by Clear Up for development, educational, relief and health organizations in Palestine: your team builds a “smart brain” for your organization’s knowledge and applies it to a real case, with an impact report and an expansion plan. Deadline ${DEADLINE}.`),
};
export const HER_META = {
  title: L('منحة Empower Her: تمكين النساء والفتيات في غزة اقتصادياً بالمهارات الرقمية والذكاء الاصطناعي', 'Empower Her: the economic empowerment of women and girls in Gaza through digital skills and AI'),
  description: L('برنامج من المسرّعة الذكية في كلير أب يساعد النساء والفتيات المهمشات في غزة على استعادة الدخل ورقمنة مشاريعهن والربح عبر التسويق والتصميم بالذكاء الاصطناعي والعمل عن بُعد. ادعم الدورة القادمة: 40 فتاة، شهران، 10 آلاف دولار.',
    'A Clear Up Smart Accelerator program helping marginalized women and girls in Gaza regain income, digitize their projects and earn through AI marketing, design and remote work. Support the next cohort: 40 girls, two months, $10,000.'),
};

const APPLY = '/accelerator/grant/#apply';
const APPLY_L = ['قدّم على المنحة', 'Apply for the grant'];

export function grantSections() {
  const P = 'grant';
  return [
    sec(P, 'kd6gr-head', 'landingHeadSection', {
      kicker: L('منحة المسرّعة الذكية للمؤسسات · التحول المؤسسي بالذكاء الاصطناعي', 'The Smart Accelerator Grant for Organizations · AI-driven institutional transformation'),
      title: L('منحة لمؤسستك ليواكب فريقها التحول المؤسسي بالذكاء الاصطناعي', 'A grant for your organization, so its team keeps pace with AI-driven institutional transformation'),
      lead: T('برنامج تدريبي تطبيقي يرفع إنتاجية مؤسستك وكفاءتها وفعاليتها، ويحسّن العمليات وإدارة الموارد والمال، ويقلّل الجهد والموارد المهدورة، بما يقوّي استدامة تمويلها. 5 منح ممولة بالكامل من كلير أب ضمن مسؤوليتها المجتمعية',
        'A practical upskilling program that raises your organization’s productivity, efficiency and effectiveness, improves operations and the management of resources and money, and reduces wasted effort and resources, in ways that strengthen its funding sustainability. 5 grants fully funded by Clear Up as part of its community responsibility'),
      buttons: [btn(...APPLY_L, APPLY), btn(DIAG, DIAG_EN, BOOK)],
      note: L(`آخر موعد للتقديم: ${DEADLINE}`, `Application deadline: ${DEADLINE}`),
    }),
    sec(P, 'kd6gr-video', 'videoSection', {
      layout: 'side',
      eyebrow: L('شاهد قبل أن تقدّم', 'Watch before you apply'),
      title: L('لماذا أطلقنا هذه المنحة؟', 'Why did we launch this grant?'),
      text: T('للأسف، لا مؤسساتنا ولا وزاراتنا مستعدة بعد للتحول بالذكاء الاصطناعي. لهذا أطلقنا المسرّعة الذكية: لتبدأ مؤسستك التحول بفريقها هي، وبنظام آمن تملكه',
        'Sadly, neither our organizations nor our ministries are ready yet for AI transformation. That is why we launched the Smart Accelerator: so your organization starts the transformation with its own team, on a secure system it owns'),
      items: [video(IG_NOT_READY, 'للأسف لا مؤسساتنا ولا وزاراتنا مستعدين للتحول بالذكاء الاصطناعي', 'Sadly, neither our organizations nor our ministries are ready for AI transformation')],
    }),
    stats(P, 'kd6gr-nums', L('المنحة بالأرقام', 'The grant in numbers'), [
      ['12', '12', 'ساعة تدريب وبناء تطبيقي', 'hours of hands-on training & building'],
      ['3–4', '3–4', 'أسابيع تنفيذ مع فريقكم', 'weeks of delivery with your team'],
      ['1', '1', 'عقل ذكي يعمل على حالة حقيقية من عملكم', 'smart brain working on a real case from your work'],
      ['5', '5', 'منح تموّلها كلير أب في هذه الدورة', 'grants funded by Clear Up in this cohort'],
    ]),
    sec(P, 'kd6gr-what', 'videoSection', {
      eyebrow: L('ما هي المنحة', 'What the grant is'),
      title: L('فريقكم يبني «عقلاً ذكياً» لمعرفة مؤسستكم', 'Your team builds a “smart brain” for your organization’s knowledge'),
      text: T('ضمن دعمنا للمؤسسات التنموية والتعليمية والإغاثية والصحية في فلسطين، أطلقنا المسرّعة الذكية للمؤسسات. خلال 12 ساعة على مدى 3 إلى 4 أسابيع، يبني فريقكم معنا «عقلاً ذكياً» يجمع معرفة المؤسسة ويعمل على حالة استخدام حقيقية من عملكم، وينتهي البرنامج بتقرير أثر وخطة توسع\n\nالنظام مبني وفق معايير الأمان والحوكمة، ويقوده موظفوكم الذين يتحكمون في بياناته وصلاحياته، لأنهم الأقدر على توجيهه لمصلحة مؤسستكم، فتبقى القرارات والمعرفة داخلها',
        'As part of our support for development, educational, relief and health organizations in Palestine, we launched the Smart Accelerator for Organizations. Over 12 hours across 3 to 4 weeks, your team builds with us a “smart brain” that brings together your organization’s knowledge and works on a real use case from your work. The program ends with an impact report and an expansion plan\n\nThe system is built to security and governance standards and is led by your own staff, who control its data and permissions, because they are best placed to steer it in your organization’s interest, keeping decisions and knowledge in-house'),
    }),
    sec(P, 'kd6gr-stages', 'cardsSection', {
      eyebrow: L('مراحل المنحة', 'Grant stages'),
      title: L('خمس مراحل، و5 منح ومؤسستان احتياطيتان', 'Five stages, 5 grants and 2 reserves'),
      variant: 'numbered', min: 220,
      items: [
        ['أسبوعان', 'التقديم', 'نموذج إلكتروني يستغرق 10 إلى 12 دقيقة', '2 weeks', 'Application', 'An online form that takes 10–12 minutes'],
        ['يوم واحد', 'فحص الأهلية', 'فحص بنعم أو لا على معايير الأهلية الخمسة', '1 day', 'Eligibility check', 'A yes/no check against the five eligibility criteria'],
        ['3 أيام', 'التقييم', 'تُقيَّم الطلبات على سلّم من 100 نقطة، وينتقل الأعلى تقييماً إلى مكالمة التأهيل', '3 days', 'Scoring', 'Applications are scored on a 100-point rubric; the highest-scoring move to the qualification call'],
        ['20 دقيقة لكل مؤسسة', 'مكالمة التأهيل', 'مع صاحب القرار في المؤسسة للتحقق من الإجابات، ويعرض فريقكم أمثلة على طريقة عملكم دون أي بيانات حساسة. بعدها نختار المؤسسات الخمس الفائزة ومؤسستين احتياطيتين', '20 min per organization', 'Qualification call', 'With the organization’s decision-maker, to verify answers; your team shows examples of how you work, without any sensitive data. The 5 grant recipients and 2 reserves are then selected'],
        ['12 ساعة على 3–4 أسابيع', 'التنفيذ', 'يبدأ بعد توقيع اتفاقية التزام، وينتهي بيوم عرض ختامي وخطة للمرحلة التالية', '12 hours over 3–4 weeks', 'Delivery', 'Starts after signing a commitment agreement, and ends with a final demo day and a plan for the next phase'],
      ].map(([tag, t, d, tagE, tE, dE]) => card({ tag: L(tag, tagE), t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6gr-elig', 'cardsSection', {
      anchor: 'eligibility',
      eyebrow: L('معايير الأهلية', 'Eligibility criteria'),
      title: L('هل مؤسستك مؤهلة؟', 'Is your organization eligible?'),
      variant: 'check', min: 260,
      items: [
        ['مسجّلة وتعمل منذ سنة على الأقل، ولديها 5 موظفين أو أكثر', 'Registered and operating for at least one year, with 5 or more staff'],
        ['لديها معرفة مكتوبة يمكن مشاركتها (سياسات، أدلة، تقارير، أسئلة شائعة)', 'Has written knowledge it can share (policies, guides, reports, FAQs)'],
        ['يحضر صاحب القرار (المدير التنفيذي أو العام) جلسة الانطلاق ويوم العرض شخصياً', 'The decision-maker (executive or general director) attends the kickoff and demo day in person'],
        ['تعيّن منسقاً داخلياً لـ3 ساعات أسبوعياً على مدى 4 أسابيع', 'Appoints an internal coordinator for 3 hours a week over 4 weeks'],
        ['تسمح أنظمتها الداخلية والجهات المانحة لها باستخدام أدوات الذكاء الاصطناعي السحابية على جزء من بياناتها غير الحساسة', 'Its internal rules and funders allow cloud AI tools on part of its non-sensitive data'],
      ].map(([t, tE]) => card({ t: L(t, tE) })),
      foot: T('أي «لا» تعني أن هذه الدورة ليست المناسبة الآن، ويسعدنا أن نبقى على تواصل للدورات القادمة', 'Any “no” means this cohort isn’t the right fit for now. We’d be glad to stay in touch for future cohorts'),
      cta: { label: L(...APPLY_L), href: APPLY },
    }),
    sec(P, 'kd6gr-hours', 'cardsSection', {
      eyebrow: L('ماذا تشمل الـ12 ساعة', 'What the 12 hours include'),
      title: L('خمس جلسات، ولكل جلسة مخرج', 'Five sessions, each with an output'),
      variant: 'numbered', min: 200,
      items: [
        ['ساعتان', 'التشخيص وتحديد حالة الاستخدام', 'مؤشر نجاح متفق عليه (قبل/بعد)', '2 hours', 'Diagnosis & use-case definition', 'An agreed before/after success indicator'],
        ['3 ساعات', 'تجهيز المعرفة والبيانات', 'قاعدة معرفة منظمة', '3 hours', 'Knowledge & data preparation', 'An organized knowledge base'],
        ['4 ساعات', 'بناء العقل الذكي', 'نموذج يعمل على حالة استخدام واحدة', '4 hours', 'Building the smart brain', 'A working model on one use case'],
        ['ساعتان', 'تدريب الفريق والاختبار', '5 مستخدمين يستخدمونه فعلياً', '2 hours', 'Team training & testing', '5 users actively using it'],
        ['ساعة', 'يوم العرض وخطة التوسع', 'تقرير أثر وخطة المرحلة التالية', '1 hour', 'Demo day & expansion plan', 'Impact report and next-phase plan'],
      ].map(([tag, t, d, tagE, tE, dE]) => card({ tag: L(tag, tagE), t: L(t, tE), d: T(d, dE) })),
      foot: T('المجموع: 12 ساعة', 'Total: 12 hours'),
    }),
    sec(P, 'kd6gr-get', 'cardsSection', {
      eyebrow: L('ما تحصل عليه مؤسستك', 'What your organization receives'),
      title: L('خمسة مخرجات، بلا رسوم', 'Five outputs, free of charge'),
      min: 260,
      items: [
        ['تقييم مؤسسي', 'تحديد التحديات التشغيلية والفجوات وأولويات التطوير', 'Institutional assessment', 'Identify operational challenges, gaps and development priorities'],
        ['عقل ذكي يعمل', 'نموذج يجمع معرفة مؤسستك ويعمل على حالة استخدام حقيقية', 'A smart brain that works', 'A model that brings together your organization’s knowledge and works on a real use case'],
        ['فريق مدرَّب', '5 موظفين على الأقل يستخدمون النموذج فعلياً في عملهم', 'A trained team', 'At least 5 staff actively using the model in their work'],
        ['تقرير أثر وخطة توسع', 'قياس قبل/بعد، وخارطة طريق بأولويات واضحة للمرحلة التالية', 'Impact report & expansion plan', 'Before/after measurement and a roadmap with clear priorities for the next phase'],
        ['إعلام رقمي وأثر ظاهر', 'ربط التحسين الداخلي بحضور إعلامي يعكسه: قصص أثر ومحتوى وهوية رقمية تُظهر إنجازاتكم لجمهوركم وشركائكم', 'Digital media & visible impact', 'Connect internal improvement to a media presence that reflects it: impact stories, content and a digital identity that show your achievements to your audience and partners'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6gr-safe', 'cardsSection', {
      eyebrow: L('الأمان والحوكمة', 'Security & governance'),
      title: L('بياناتكم تبقى عندكم', 'Your data stays with you'),
      lead: T('نعرف أن حماية البيانات أولوية لكل مؤسسة، خصوصاً التي تعمل مع شركاء دوليين ومستفيدين. صمّمنا البرنامج بحيث تبقى بياناتكم الحساسة تحت سيطرة فريقكم',
        'We know data protection is a priority for every organization, especially those working with international partners and beneficiaries. The program is designed so your sensitive data stays under your team’s control'),
      variant: 'check', min: 260,
      items: [
        ['موظفوكم يقودون النظام', 'هم من يجهّزون البيانات ويحددون الصلاحيات وقواعد الاستخدام، لأنهم الأقدر على توجيهه لمصلحة مؤسستكم', 'Your staff lead the system', 'They prepare the data and set permissions and usage rules, because they are best placed to steer it in your organization’s interest'],
        ['دورنا منهجي', 'نقدّم الأطر والقوالب والتوجيه، ولا نطّلع على بيانات المستفيدين الحساسة', 'Our role is methodological', 'We provide frameworks, templates and guidance, and we don’t view sensitive beneficiary data'],
        ['أمثلة تدريب آمنة', 'ندرّب بحالات افتراضية أو مجهّلة، ولا نستخدم بيانات مستفيدين حقيقية أبداً', 'Safe training examples', 'We train with hypothetical or anonymized cases, never real beneficiary data'],
        ['سرية ملتزم بها', 'اتفاقية عدم إفصاح (NDA) عند الطلب، وتدريب على الاستخدام الآمن لأدوات الذكاء الاصطناعي', 'Confidentiality, committed', 'An NDA on request, plus training on the safe use of AI tools'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
      footTitle: L('ما بعد البرنامج', 'Beyond the program'),
      extra: [T('النتيجة ليست معرفة بالأدوات فقط، بل نموذج يعمل وخارطة طريق واضحة. ومؤسستكم حرة في المضي بالمرحلة التالية وحدها، أو مع كلير أب، أو مع أي جهة أخرى',
        'The outcome isn’t just knowledge of tools, but a working model and a clear roadmap. Your organization is free to take the next phase forward independently, with Clear Up, or with any other provider')],
    }),
    sec(P, 'kd6gr-media', 'cardsSection', {
      eyebrow: L('خدماتنا في الإعلام الرقمي', 'Our digital media services'),
      title: L('من تحسين داخلي إلى أثر يراه الجميع', 'From internal improvement to impact everyone can see'),
      lead: T('التحول لا يكتمل عندما يتحسن الأداء داخل المؤسسة، بل عندما يصل أثره إلى الناس والشركاء الذين تخدمهم. لذلك يرتبط البرنامج بخدماتنا في الإعلام الرقمي',
        'Transformation isn’t complete when performance improves inside the organization, only when its impact reaches the people and partners it serves. That’s why the program connects to our digital media services'),
      min: 220,
      items: [
        ['توثيق الأثر والقصص', 'تحويل نتائجكم إلى قصص واضحة ومقنعة', 'Impact documentation & stories', 'Turning your results into clear, compelling stories'],
        ['إنتاج المحتوى والفيديو', 'محتوى احترافي يعكس عملكم وإنجازاتكم', 'Content & video production', 'Professional content that reflects your work and achievements'],
        ['الهوية الرقمية والسمعة', 'حضور متسق يبني الثقة والشفافية', 'Digital identity & reputation', 'A consistent presence that builds trust and transparency'],
        ['تقارير ذكية قابلة للنشر', 'تقارير دورية بلغة واضحة لجمهوركم وشركائكم', 'Smart, publishable reports', 'Regular reports in clear language for your audience and partners'],
        ['الحملات والإعلانات الرقمية', 'حملات تصل إلى الجمهور المناسب برسالة واضحة', 'Digital campaigns & ads', 'Campaigns that reach the right audience with a clear message'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
      cta: { label: L('خدمة التواجد الرقمي', 'The digital presence service'), href: '/programs/digital-presence/' },
    }),
    sec(P, 'kd6gr-impact', 'cardsSection', {
      eyebrow: L('الأثر المتوقع لمؤسستك', 'Expected impact for your organization'),
      title: L('ما يبقى بعد البرنامج', 'What stays after the program'),
      variant: 'check', min: 240,
      items: [
        ['قدرات مؤسسية أقوى', 'Stronger institutional capabilities'],
        ['وقت أقل على المهام المتكررة', 'Less time spent on repetitive tasks'],
        ['خارطة طريق مكتوبة بأولويات واضحة', 'A written roadmap with clear priorities'],
        ['استخدام مسؤول وآمن للذكاء الاصطناعي', 'Responsible, secure use of AI'],
        ['أثر أوضح وحضور إعلامي أقوى', 'Clearer impact and a stronger media presence'],
        ['أساس لتحسين قابل للقياس ومستدام', 'A base for measurable, lasting improvement'],
      ].map(([t, tE]) => card({ t: L(t, tE) })),
    }),
    stats(P, 'kd6gr-why', L('لماذا كلير أب؟', 'Why Clear Up?'), [
      ['+1,200', '1,200+', 'ساعة تدريب واستشارة', 'hours of training and consulting'],
      ['+40', '40+', 'مؤسسة وعلامة تجارية منذ 2023', 'organizations and brands since 2023'],
      ['+70', '70+', 'شاباً وشابة دُرّبوا حتى الإطلاق', 'young people trained through to launch'],
      ['60784', '60784', 'رقم تسجيل الشركة في فلسطين', 'registered company in Palestine'],
    ]),
    faq(P, 'kd6gr-faq', L('أسئلة شائعة', 'FAQ'), L('أسئلة عن منحة المسرّعة الذكية', 'Questions about the Smart Accelerator Grant'), [
      ['هل المنحة مجانية فعلاً؟', 'نعم. المنح الخمس ممولة بالكامل من كلير أب ضمن مسؤوليتها المجتمعية، للمؤسسات التي تستوفي معايير الأهلية. المطلوب من المؤسسة هو الالتزام: منسق داخلي 3 ساعات أسبوعياً، وحضور صاحب القرار للانطلاق ويوم العرض',
        'Is the grant really free?', 'Yes. The five grants are fully funded by Clear Up as part of its community responsibility, for organizations that meet the eligibility criteria. What we ask of the organization is commitment: an internal coordinator for 3 hours a week, and the decision-maker at the kickoff and demo day'],
      ['من يمكنه التقديم؟', 'المؤسسات التنموية والتعليمية والإغاثية والصحية في فلسطين، المسجّلة منذ سنة على الأقل ولديها 5 موظفين أو أكثر، وتستوفي بقية معايير الأهلية',
        'Who can apply?', 'Development, educational, relief and health organizations in Palestine, registered for at least a year with 5 or more staff, that meet the other eligibility criteria'],
      ['ما هو «العقل الذكي»؟', 'نموذج ذكاء اصطناعي يجمع معرفة مؤسستكم المكتوبة (سياسات، أدلة، تقارير، أسئلة شائعة) ويعمل على حالة استخدام حقيقية من عملكم، ويستخدمه 5 موظفين على الأقل في نهاية البرنامج',
        'What is the “smart brain”?', 'An AI model that brings together your organization’s written knowledge (policies, guides, reports, FAQs) and works on a real use case from your work, used by at least 5 staff by the end of the program'],
      ['هل تطّلعون على بيانات المستفيدين؟', 'لا. فريقكم يجهّز البيانات ويحدد الصلاحيات، ونحن ندرّب بحالات افتراضية أو مجهّلة، مع اتفاقية عدم إفصاح عند الطلب',
        'Do you see beneficiary data?', 'No. Your team prepares the data and sets the permissions, and we train with hypothetical or anonymized cases, with an NDA on request'],
      ['ما آخر موعد للتقديم؟', `${DEADLINE}. التقديم عبر نموذج إلكتروني يستغرق 10 إلى 12 دقيقة`,
        'What is the application deadline?', `${DEADLINE}. You apply through an online form that takes 10 to 12 minutes`],
    ]),
    // (the application form k29form follows here, then:)
    band(P, 'kd6gr-band', ['قدّم على المنحة', 'لمؤسستك'], ['Apply for the grant', 'for your organization'],
      `5 منح تموّلها كلير أب للمؤسسات المؤهلة. نبدأ بجلسة تشخيص مجانية تخرجون منها بملاحظة مكتوبة وخطوة أولى واضحة. آخر موعد للتقديم: ${DEADLINE}`,
      `5 grants funded by Clear Up for eligible organizations. We start with a free diagnostic session that leaves you with a written note and a clear first step. Application deadline: ${DEADLINE}`,
      { cta: L(...APPLY_L), href: APPLY, second: { label: L(DIAG, DIAG_EN), href: BOOK } }),
  ];
}

export function herSections() {
  const P = 'empower-her';
  const SUPPORT = ['ادعم الدورة القادمة', 'Support the next cohort'];
  const WA_US = ['تواصل معنا عبر واتساب', 'Contact us on WhatsApp'];
  return [
    sec(P, 'kd6eh-head', 'landingHeadSection', {
      kicker: L('برنامج من داخل المسرّعة الذكية في كلير أب · للفتيات والنساء المهمشات', 'A program from inside Clear Up’s Smart Accelerator · for marginalized girls and women'),
      title: L('الاستثمار في النساء والفتيات في غزة للتمكين الاقتصادي الرقمي', 'Investing in women and girls in Gaza for digital economic empowerment'),
      lead: T('برنامج للتمكين الاقتصادي يساعد النساء والفتيات على التعافي واستعادة مصادر دخلهن، ورقمنة مشاريعهن، وتحقيق الربح من خلال التسويق والتصميم بالذكاء الاصطناعي والعمل عن بُعد، حتى في ظل شحّ الموارد',
        'An economic empowerment program that helps women and girls recover and regain their income, digitize their projects, and earn through AI-powered marketing and design and remote work, even when resources are scarce'),
      chips: [L('التعليم والتمكين الاقتصادي', 'Education & economic empowerment')],
      buttons: [btn(...SUPPORT, '#support'), btn(...WA_US, WA_LINK)],
    }),
    stats(P, 'kd6eh-nums', L('من تدريب المسرّعة في كلير أب مع النساء والفتيات في غزة', 'From Clear Up’s accelerator training with women and girls in Gaza'), [
      ['+50', '50+', 'امرأة وفتاة تدرّبن على تطوير الأعمال والتسويق', 'women and girls trained in business development and marketing'],
      ['شهران', '2 months', 'من أول جلسة حتى نتائج حقيقية في السوق', 'from the first session to real results in the market'],
      ['~6', '~6', 'نساء حققن أرباحاً خلال البرنامج نفسه', 'women made a profit during the program itself'],
    ]),
    sec(P, 'kd6eh-why', 'videoSection', {
      eyebrow: L('لماذا هذا البرنامج', 'Why this program'),
      title: L('نؤمن بأن النساء والفتيات يستحققن أن يُرَين ويُسمَعن', 'We believe women and girls deserve to be seen and heard'),
      text: T('نقدّر الأفكار الأصيلة ونستثمر فيها. هدفنا المشترك هو دعم النساء من المجتمعات التي يخدمنها. معاً، نحن أقوى\n\nفي غزة، فقدت كثير من النساء والفتيات مصادر دخلهن وأماكن عملهن ووصولهن إلى الأسواق. وتفتح المهارات الرقمية والذكاء الاصطناعي طريقاً للعودة: عمل يُنجز عن بُعد، بموارد قليلة، ويصل إلى ما هو أبعد من حيّ واحد',
        'We value original ideas and invest in them. Our shared goal is to support women from the communities they serve. Together, we are stronger\n\nIn Gaza, many women and girls have lost their income, their workplaces and their access to markets. Digital skills and AI open a way back: work done remotely, with few resources, that reaches far beyond one neighbourhood'),
    }),
    sec(P, 'kd6eh-goals', 'cardsSection', {
      eyebrow: L('ثلاثة أهداف', 'Three goals'),
      title: L('من التعافي إلى الربح', 'From recovery to profit'),
      variant: 'numbered', min: 240,
      items: [
        ['التعافي', 'مساعدة النساء على استعادة الدخل بعد فقدان مصادر رزقهن', 'Recovery', 'Helping women regain income after losing their livelihoods'],
        ['مواكبة الذكاء الاصطناعي', 'مهارات عملية بالذكاء الاصطناعي في التسويق والتصميم وصناعة المنتجات', 'Keeping pace with AI', 'Practical AI skills in marketing, design and product creation'],
        ['الربح', 'تحويل المهارات والمشاريع الصغيرة إلى دخل حقيقي ومستدام', 'Profit', 'Turning skills and small projects into real, lasting income'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6eh-areas', 'cardsSection', {
      eyebrow: L('مجالات البرنامج', 'Program areas'),
      title: L('مجالات برنامج Empower Her', 'The Empower Her program areas'),
      min: 240,
      items: [
        ['التسويق بالذكاء الاصطناعي', 'تسويق رقمي مدعوم بالذكاء الاصطناعي: محتوى وإعلانات وبيع عبر الإنترنت', 'AI marketing', 'AI-supported digital marketing: content, ads and selling online'],
        ['رقمنة المشاريع والعمل عن بُعد', 'تمكين اقتصادي ينجح رغم شحّ الموارد والنزوح', 'Digitizing projects & remote work', 'Economic empowerment that works despite scarce resources and displacement'],
        ['الباحثات عن عمل', 'مهارات وملفات أعمال تساعد الباحثات عن عمل على إيجاد فرص مدفوعة عن بُعد', 'Women seeking work', 'Skills and portfolios that help women find paid remote opportunities'],
        ['تمكين المشاريع الصغيرة', 'مرافقة المشاريع الصغيرة التي تقودها النساء للوصول إلى العملاء وزيادة الأرباح', 'Empowering small businesses', 'Supporting women-led small businesses to reach customers and grow their profits'],
        ['النشاط النسوي', 'تمكين النساء من رواية قصصهن عبر التسويق والتصميم وصناعة المنتجات والبرمجيات بالذكاء الاصطناعي، لصناعة التغيير', 'Women’s activism', 'Enabling women to tell their stories through AI marketing, design, product-making and software, to drive change'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6eh-led', 'cardsSection', {
      eyebrow: L('حلول تقودها النساء', 'Women-led solutions'),
      title: L('حلول تقودها النساء لمشكلات مجتمعاتهن', 'Women-led solutions to their communities’ problems'),
      lead: T('ندعو النساء وحلولهن للمشكلات التي تواجه مجتمعاتهن، لأننا نؤمن بأن أصواتهن أساسية في مواجهة التحديات التي تعيشها النساء والفتيات. ومن هذه المشاريع',
        'We invite women and their solutions to the problems their communities face, because we believe their voices are essential to meeting the challenges women and girls live with. Among these projects'),
      min: 300,
      items: [
        ['صيدلية إلكترونية', 'لتسهيل وصول المرضى إلى الأدوية التي يحتاجونها', 'An online pharmacy', 'Making it easier for patients to get the medicines they need'],
        ['ترميم الأثاث والحفاظ على الهوية', 'بناء وترميم الأثاث المدمّر، واستخدام بدائل أثاث فعّالة تزيّن الأفراح التراثية، للمحافظة على الهوية الفلسطينية وأصالتها', 'Restoring furniture, preserving identity', 'Building and restoring destroyed furniture, and using effective furniture alternatives to decorate traditional celebrations, preserving Palestinian identity and heritage'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6eh-stories', 'videoSection', {
      eyebrow: L('قصصهن بأصواتهن', 'Their stories, in their voices'),
      title: L('قصصهن بأصواتهن', 'Their stories, in their own voices'),
      lead: L('نساء من البرنامج يروين كيف ساعدهن التسويق الرقمي على تحقيق الربح. اضغطوا تشغيل للمشاهدة', 'Women from the program tell how digital marketing helped them earn. Press play to watch'),
      items: [
        video(HER_VIDEOS[0], 'قصة نجاح 1: متدربة تحكي ما تعلّمته في البرنامج', 'Success story 1: a trainee on what she learned in the program'),
        video(HER_VIDEOS[1], 'قصة نجاح 2: متدربة تروي كيف غيّر البرنامج عملها', 'Success story 2: a trainee on how the program changed her work'),
        video(HER_VIDEOS[2], 'قصة نجاح 3: مشاركة تروي تجربتها', 'Success story 3: a participant shares her experience'),
      ],
    }),
    sec(P, 'kd6eh-support', 'cardsSection', {
      anchor: 'support',
      eyebrow: L('معاً، نحن أقوى', 'Together, we are stronger'),
      title: L('استثمروا معنا في الدورة القادمة من برنامج Empower Her', 'Invest with us in the next Empower Her cohort'),
      lead: T('من داخل المسرّعة الذكية في كلير أب، للفتيات والنساء المهمشات في غزة. نبحث عن تمويل جزئي أو كامل', 'From inside Clear Up’s Smart Accelerator, for marginalized girls and women in Gaza. We are looking for partial or full funding'),
      min: 200,
      items: [
        ['$10,000', 'الميزانية الإجمالية', '$10,000', 'Total budget'],
        ['40', 'فتاة يتم تمكينهن', '40', 'girls empowered'],
        ['شهران', 'مدة البرنامج', '2 months', 'Program length'],
        ['60 ساعة', 'تدريب لكل فتاة', '60 hours', 'of training per girl'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
      cta: { label: L('ادعم البرنامج (تمويل جزئي أو كامل)', 'Support the program (partial or full funding)'), href: WA_LINK },
    }),
    faq(P, 'kd6eh-faq', L('أسئلة شائعة', 'FAQ'), L('أسئلة عن برنامج Empower Her', 'Questions about Empower Her'), [
      ['ما هو برنامج Empower Her؟', 'برنامج للتمكين الاقتصادي الرقمي من داخل المسرّعة الذكية في كلير أب، يساعد النساء والفتيات المهمشات في غزة على استعادة الدخل ورقمنة مشاريعهن والربح عبر التسويق والتصميم بالذكاء الاصطناعي والعمل عن بُعد',
        'What is Empower Her?', 'A digital economic empowerment program from inside Clear Up’s Smart Accelerator, helping marginalized women and girls in Gaza regain income, digitize their projects and earn through AI marketing and design and remote work'],
      ['من تستفيد من البرنامج؟', 'النساء والفتيات المهمشات في غزة: صاحبات المشاريع الصغيرة، والباحثات عن عمل، ومن فقدن مصادر دخلهن',
        'Who benefits from the program?', 'Marginalized women and girls in Gaza: small business owners, women seeking work, and those who have lost their income'],
      ['ما نتائج الدورات السابقة؟', 'أكثر من 50 امرأة وفتاة تدرّبن على تطوير الأعمال والتسويق، وحققت نحو 6 نساء أرباحاً خلال البرنامج نفسه، في شهرين من أول جلسة',
        'What were the results of previous cohorts?', 'More than 50 women and girls trained in business development and marketing, and about 6 women made a profit during the program itself, within two months of the first session'],
      ['كيف يمكن دعم الدورة القادمة؟', 'الدورة القادمة تمكّن 40 فتاة خلال شهرين، بواقع 60 ساعة تدريب لكل فتاة، بميزانية إجمالية 10 آلاف دولار. نقبل تمويلاً جزئياً أو كاملاً، وللتواصل: واتساب ‎+970 56 700 6999 أو info@clearupagency.com',
        'How can I support the next cohort?', 'The next cohort empowers 40 girls over two months, with 60 hours of training per girl, on a total budget of $10,000. We welcome partial or full funding. Contact: WhatsApp +970 56 700 6999 or info@clearupagency.com'],
    ]),
    band(P, 'kd6eh-band', ['استثمروا في امرأة،', 'يتغيّر بيت ومجتمع'], ['Invest in a woman,', 'and a home and a community change'],
      'تواصلوا معنا لتمويل الدورة القادمة كلياً أو جزئياً', 'Contact us to fund the next cohort in full or in part',
      { cta: L('تواصل عبر واتساب', 'Contact us on WhatsApp'), href: WA_LINK, second: { label: L('راسلنا بالبريد', 'Email us'), href: MAIL } }),
  ];
}
