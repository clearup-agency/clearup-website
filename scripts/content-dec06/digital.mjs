// «التواجد الرقمي للمؤسسات» — /programs/digital-presence/ (the content file «صفحة التواجد الرقمي», Dec 5, 2026)
import { L, T, card, btn, sec, faq, band, FREE, FREE_EN, BOOK, WA, WA_EN } from './lib.mjs';

export const META = {
  title: L('التواجد الرقمي للمؤسسات: أفلام قصيرة وتصوير وحملات', 'Digital presence for organizations: short films, photography and campaigns'),
  description: L('خدمة ClearUp للتواجد الرقمي للمؤسسات من غزة: استراتيجية حضور، وأفلام قصيرة، وإنتاج فيديو وتصوير، وهوية، وحملات، وفعاليات، وتقارير شهرية، وحماية للسمعة.',
    'ClearUp’s digital presence service for organizations, from Gaza: presence strategy, short films, video production and photography, identity, campaigns, events, monthly reports and reputation protection.'),
};

export function sections(storiesData) {
  const P = 'svc-digital';
  return [
    sec(P, 'kd6dg-head', 'landingHeadSection', {
      kicker: L('خدمة التواجد الرقمي للمؤسسات', 'Digital presence for organizations'),
      title: L('نبني لمؤسستك حضوراً لا يُنسى', 'We build your organization a presence people remember'),
      lead: T('الممول يموّل الأثر الذي يراه. نصوّر عملكم على الأرض، ونحكيه بقصص تحفظ كرامة الناس، ونوصله إلى الممول والمتبرع والمجتمع',
        'Funders fund the impact they can see. We film your work on the ground, tell it in stories that keep people’s dignity, and bring it to funders, donors and the community'),
      buttons: [btn(FREE, FREE_EN, BOOK), btn('شاهد ماذا يقول عملاؤنا', 'See what our clients say', '#client-works')],
    }),
    sec(P, 'kd6dg-svc', 'cardsSection', {
      eyebrow: L('خدماتنا', 'Our services'),
      title: L('كل ما يحتاجه حضور مؤسستك، عند فريق واحد', 'Everything your organization’s presence needs, with one team'),
      min: 260,
      items: [
        ['استراتيجيات حضور فعالة', 'نضع المستفيد والمانح في قلب الاستراتيجية: لمن نحكي، وماذا يحتاج أن يرى، وأين نصل إليه', 'Effective presence strategies', 'We put beneficiaries and funders at the heart of the strategy: who we speak to, what they need to see, and where we reach them'],
        ['أفلام قصيرة', 'قصة إنسان في دقيقة أو دقيقتين، تجمع التبرعات وتحفظ كرامته', 'Short films', 'One person’s story in a minute or two, raising donations while keeping their dignity'],
        ['إنتاج الفيديو', 'إنتاج احترافي من الفكرة إلى المونتاج: فيديو تعريفي، وتقارير مصورة، وريلز للمنصات', 'Video production', 'Professional production from idea to edit: introductory videos, video reports and reels for the platforms'],
        ['التصوير', 'صور من الميدان والأنشطة تصلح للتقرير والموقع والمطبوعات', 'Photography', 'Photos from the field and activities, fit for reports, the website and print'],
        ['هوية تعكس أثر مؤسستك', 'شعار وألوان وطريقة كلام واحدة في كل منصة، يعرفكم الناس منها', 'An identity that reflects your impact', 'One logo, palette and voice on every platform, so people recognize you'],
        ['إدارة الحملات المتكاملة', 'حملات توعية وجمع تبرعات من الخطة إلى الإعلان الممول والرد على الجمهور', 'Integrated campaign management', 'Awareness and fundraising campaigns, from the plan to paid ads and replying to the audience'],
        ['إدارة وتنظيم الفعاليات', 'ننظم الفعالية ونصوّرها، ثم ننشر منها محتوى لأسابيع بعدها', 'Event management', 'We organize and film the event, then publish content from it for weeks afterwards'],
        ['تحليل وتقارير', 'تقرير شهري: كم شخصاً وصلنا، ومن تفاعل، وكم تبرعاً جاء، وماذا نغيّر الشهر القادم', 'Analysis and reports', 'A monthly report: how many people we reached, who engaged, how many donations came in, and what we change next month'],
        ['حماية العلامة والسمعة', 'نؤمّن حساباتكم، ونبلّغ عن الصفحات التي تجمع التبرعات باسمكم، ونجهّز خطة رد للأزمات', 'Brand and reputation protection', 'We secure your accounts, report pages raising money in your name, and prepare a crisis response plan'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6dg-why', 'cardsSection', {
      eyebrow: L('لماذا نحن', 'Why us'),
      title: L('لماذا تختارنا المؤسسات؟', 'Why do organizations choose us?'),
      variant: 'check', min: 280,
      items: [
        card({ t: L('نفهم بروتوكولات المؤسسات', 'We understand organizations’ protocols'), d: T('الموافقات، وحماية المستفيد، ودليل الظهور الخاص بكل ممول. نعمل بها من أول يوم', 'Approvals, beneficiary protection and each funder’s visibility guidelines. We work by them from day one') }),
        card({ t: L('فريقنا في غزة', 'Our team is in Gaza'), d: T('نصل إلى الميدان ونصوّر حيث تعملون، ونخدم المؤسسات خارج غزة عن بُعد', 'We reach the field and film where you work, and serve organizations outside Gaza remotely') }),
        card({ t: L('قصص تحفظ الكرامة', 'Stories that keep dignity'), d: T('نصوّر بموافقة صاحب القصة، ونراجع كل مادة معكم قبل النشر', 'We film with the consent of the person in the story, and review every piece with you before publishing') }),
        card({ t: L('نتائج بالأرقام', 'Results in numbers'), d: T('حملة مشوار وصلت إلى أكثر من 500 ألف شخص في أسبوع دون إعلانات ممولة، ثم تكفّلت مؤسسة كويتية بالمشروع', 'The Mishwar campaign reached more than 500,000 people in a week without paid ads, and a Kuwaiti foundation then sponsored the project'), cta: L('القصة كاملة', 'The full story'), href: '/work/mishwar/' }),
        card({ t: L('فريق واحد ومسؤول واحد', 'One team, one point of contact'), d: T('استراتيجية وتصوير ومونتاج وحملات وتقارير، ومسؤول واحد يتابع معكم', 'Strategy, filming, editing, campaigns and reports, with one person following up with you') }),
        card({ t: L('شركة مرخّصة', 'A licensed company'), d: T('مسجلة في فلسطين برقم 60784 منذ 2023. غزة، الرمال، تقاطع الشهداء مع كاظم، عمارة ساق الله، الطابق السادس', 'Registered in Palestine, no. 60784, since 2023. Gaza, Al-Rimal, Al-Shuhada and Kadhim junction, Saqallah building, 6th floor') }),
      ],
    }),
    sec(P, 'kd6dg-cycle', 'cardsSection', {
      eyebrow: L('التطوير المستمر', 'Continuous improvement'),
      title: L('نطوّر حضوركم كل شهر', 'We improve your presence every month'),
      variant: 'numbered', min: 220,
      items: [
        ['نفهم', 'مؤسستكم وممولكم وجمهوركم', 'ما الذي تغيّر بسببكم، ومن يجب أن يراه', 'Understand', 'Your organization, your funder and your audience', 'What changed because of you, and who needs to see it'],
        ['نخطط', 'القصة والقناة والموعد', 'خطة محتوى شهرية ورسائل واضحة لكل جمهور', 'Plan', 'The story, the channel and the timing', 'A monthly content plan and clear messages for each audience'],
        ['ننتج وننشر', 'من الميدان إلى المنصات', 'تصوير ومونتاج ونشر ورد على الجمهور', 'Produce and publish', 'From the field to the platforms', 'Filming, editing, publishing and replying to the audience'],
        ['نقيس ونطوّر', 'مراجعة شهرية معكم', 'نزيد ما نجح، ونوقف ما لم ينجح', 'Measure and improve', 'A monthly review with you', 'We do more of what worked and stop what didn’t'],
      ].map(([tag, t, d, tagE, tE, dE]) => card({ tag: L(tag, tagE), t: L(t, tE), d: T(d, dE) })),
    }),
    // «ماذا يقولون عنا»: the testimonial videos already on the site (the same clients as Home's section)
    sec(P, 'kd6dg-stories', 'clientStoriesSection', { ...storiesData, mirror: true, anchor: 'client-works' }),
    faq(P, 'kd6dg-faq', L('أسئلة', 'Questions'), L('أسئلة عن التواجد الرقمي للمؤسسات', 'Questions about digital presence for organizations'), [
      ['ما هي خدمة التواجد الرقمي للمؤسسات؟', 'خدمة من كلير أب تبني حضور المؤسسة على الإنترنت حول أثرها: استراتيجية حضور، وأفلام قصيرة، وإنتاج فيديو وتصوير، وهوية، وحملات متكاملة، وتنظيم فعاليات، وتقارير شهرية، وحماية للعلامة والسمعة',
        'What is the digital presence service for organizations?', 'A Clear Up service that builds an organization’s online presence around its impact: a presence strategy, short films, video production and photography, identity, integrated campaigns, events, monthly reports, and brand and reputation protection'],
      ['كيف يساعد توثيق الأثر في الحصول على تمويل؟', 'الممول يموّل الأثر الذي يراه. حين يشاهد قصصاً وأرقاماً موثقة عمّا تغيّر بسببكم، يثق بقدرتكم على الإنجاز، فيجدد ويزيد. والمواد نفسها تدخل في تقاريركم ومقترحاتكم القادمة',
        'How does documenting impact help win funding?', 'Funders fund the impact they can see. When they watch stories and documented figures about what changed because of you, they trust your ability to deliver, so they renew and increase. The same material goes into your reports and future proposals'],
      ['كيف تحفظون كرامة المستفيدين في الصور والفيديو؟', 'نصوّر بموافقة صاحب القصة، ونحمي هوية الأطفال ومن يطلب ذلك، ونراجع كل مادة مع المؤسسة قبل النشر',
        'How do you protect beneficiaries’ dignity in photos and video?', 'We film with the consent of the person in the story, protect the identity of children and anyone who asks, and review every piece with the organization before publishing'],
      ['كيف تحمون سمعة مؤسستنا على الإنترنت؟', 'نؤمّن الحسابات وصلاحيات الدخول، ونلتزم بسياسات المنصات لتقليل خطر تقييد المحتوى، ونرصد الصفحات التي تنتحل اسمكم ونبلّغ عنها، ونجهّز خطة رد للأزمات',
        'How do you protect our organization’s reputation online?', 'We secure accounts and access rights, follow the platforms’ policies to reduce the risk of content restrictions, monitor and report pages impersonating you, and prepare a crisis response plan'],
      ['هل تعملون داخل غزة؟', 'نعم. فريقنا في غزة ويصوّر في الميدان، ونخدم المؤسسات خارجها عن بُعد. مقرنا في الرمال، تقاطع الشهداء مع كاظم، عمارة ساق الله، الطابق السادس',
        'Do you work inside Gaza?', 'Yes. Our team is in Gaza and films in the field, and we serve organizations outside it remotely. Our office is in Al-Rimal, Al-Shuhada and Kadhim junction, Saqallah building, 6th floor'],
      ['كيف نعرف أن الحضور الرقمي ينجح؟', 'بتقرير شهري يربط الأرقام بأهدافكم: الوصول والتفاعل، والرسائل والاستفسارات، والتبرعات والمشاركات، ثم ما نغيّره في الشهر التالي',
        'How do we know the digital presence is working?', 'Through a monthly report that ties the numbers to your goals: reach and engagement, messages and enquiries, donations and shares, and then what we change the next month'],
    ]),
    band(P, 'kd6dg-band', ['ابدأ بقصة واحدة:', 'ما الأثر الذي لم يره ممولك بعد؟'], ['Start with one story:', 'what impact hasn’t your funder seen yet?'],
      'جلسة مجانية نختار فيها معكم أقوى قصة عندكم، ونخطط كيف تصل إلى من يموّل', 'A free session where we pick your strongest story with you and plan how it reaches the people who fund',
      { cta: L(FREE, FREE_EN), whatsapp: L(WA, WA_EN) }),
  ];
}
