// «التدريب وبناء القدرات» — /programs/training/ (the content file «صفحة الخدمات» = the training service page,
// Arabic and English as given, typos fixed). The figures written in {braces} are examples the file says to
// replace: their strip is saved hidden (shown with «إظهار» in the admin once the real figures are in), and the
// hero line keeps only the confirmed «أكثر من 10 مؤسسات شريكة».
import { L, T, card, btn, sec, faq, band, stats, video, BOOK, HER_VIDEOS } from './lib.mjs';

export const META = {
  title: L('تدريب الذكاء الاصطناعي وبناء القدرات | كلير أب', 'AI Training & Capacity Building | Clear Up'),
  description: L('تدريب عملي مخصص في الذكاء الاصطناعي للأفراد والمؤسسات. اكتسب مهارات يطلبها سوق العمل حضورياً أو أونلاين مع كلير أب. احجز استشارتك المجانية.',
    'Practical, personalized AI training for individuals and organizations. Build job-ready skills in person or online with Clear Up. Book a free consultation.'),
};

const CONSULT = ['احجز استشارتك المجانية', 'Book a Free Consultation'];

export function sections() {
  const P = 'svc-training';
  return [
    sec(P, 'kd6tr-head', 'landingHeadSection', {
      kicker: L('التدريب وبناء القدرات', 'Training & Capacity Building'),
      title: L('تدريب مصمم لاحتياجاتك، لجاهزية أكبر لسوق العمل', 'Training Built Around You, Designed for the Real Market'),
      lead: T('برامج تدريبية عملية ومخصصة تحوّل مهارات الأفراد إلى فرص عمل، والفرق المؤسسية إلى فرق أكثر كفاءة. حضورياً أو أونلاين',
        'Personalized, practical training programs that turn skills into jobs, and teams into results. In person or online'),
      chips: [L('أكثر من 10 مؤسسات شريكة', '10+ partner organizations'), L('حضورياً وأونلاين', 'In person and online'), L('برامج بالعربية والإنجليزية', 'Programs in Arabic and English')],
      buttons: [btn('فرد؟ اكتشف تدريبات الأفراد', 'Find Your Program', '#individuals'), btn('مؤسسة؟ درّب فريقك', 'Train My Team', '#organizations')],
    }),
    sec(P, 'kd6tr-belief', 'cardsSection', {
      eyebrow: L('فلسفتنا', 'Our belief'),
      title: L('لا نؤمن بالتدريب الموحّد', 'Training Was Never Meant to Be One-Size-Fits-All'),
      lead: T('كل متدرب له مستوى وعقلية واحتياج معين، لذلك يجب أن يكون كل برنامج مخصصاً له. في كلير أب، يحصل كل متدرب على حقيبة عملية مخصصة تناسب احتياجاته وقدراته وطموحه، ليتميز في سوق عمل مزدحم وتنافسي',
        'Every trainee is different, so every program should be too. At Clear Up, each trainee gets a personalized learning path built around their needs, abilities and goals, so they can stand out in a competitive job market'),
      variant: 'numbered', min: 200,
      items: [
        card({ t: L('العقلية أولاً', 'Mindset first') }),
        card({ t: L('المهارة ثانياً', 'Skill second') }),
        card({ t: L('البرنامج ثالثاً', 'The program third') }),
      ],
    }),
    sec(P, 'kd6tr-what', 'videoSection', {
      eyebrow: L('من نحن في التدريب', 'Who we are'),
      title: L('ما هو تدريب كلير أب؟', 'What Is Clear Up Training?'),
      text: T('تدريب كلير أب هو ذراع التدريب في كلير أب، استوديو متخصص يصمم برامج تدريبية مخصصة تركز على المهارات العملية لتجهيز الأفراد والمؤسسات لسوق عمل أكثر فعالية. نصمم برامج فردية وجماعية للمتعلمين والمدارس والجامعات والشركات والمشاريع الصغيرة، حضورياً وأونلاين. هدفنا واضح: سد الفجوة بين التعليم وسوق العمل\n\nنحوّل الأفكار إلى تجارب، والبرامج إلى منتجات، والطموح إلى أثر قابل للتوسع',
        'Clear Up Training is the training arm of Clear Up, a specialized studio that designs personalized, skills-focused programs to prepare people and organizations for the job market. We build individual and group programs for learners, schools, universities, companies and small businesses, delivered in person and online. Our goal is simple: close the gap between education and the world of work\n\nWe turn ideas into experiences, programs into products, and ambition into scalable impact'),
    }),
    sec(P, 'kd6tr-ind', 'cardsSection', {
      anchor: 'individuals',
      eyebrow: L('للأفراد', 'For individuals'),
      title: L('جهّز نفسك لسوق العمل', 'Get Job-Ready, Your Way'),
      lead: T('سوق العمل يطلب أكثر من شهادة. يبدأ تدريبنا المخصص من مستواك اليوم، ويبني المهارات العملية التي يبحث عنها أصحاب العمل',
        'You’ve studied, but the market asks for more than a certificate. Our personalized training starts with where you are today and builds the practical skills employers are hiring for now'),
      variant: 'check', min: 260,
      items: [
        ['مسار مصمم لك', 'تقييم لمهاراتك وخطة تعلم تناسب أهدافك، لا منهج ثابت للجميع', 'A path made for you', 'A skills assessment and a learning plan matched to your goals, not a fixed syllabus'],
        ['تعلم بالتطبيق', 'مشاريع حقيقية ودراسات حالة ومحاكاة من بيئة عملك', 'Learn by doing', 'Real projects, case studies and simulations from the workplace'],
        ['مدربون واستشاريون من الميدان', 'خبرة تتجاوز 10 سنوات من رواد أعمال ودكاترة جامعات من سوق العمل', 'Mentors who’ve done it', 'Trainers with more than 10 years of hands-on experience: entrepreneurs and university lecturers from the job market'],
        ['مرونة كاملة', 'فردي أو جماعي، حضورياً أو أونلاين', 'Flexible format', 'One-to-one or group, in person or online'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
      foot: T('مناسب لـ: الطلاب، والخريجين الجدد، والباحثين عن عمل، ومن يغيّرون مسارهم المهني، والمستقلين', 'Ideal for: students, fresh graduates, job seekers, career changers and freelancers'),
    }),
    sec(P, 'kd6tr-ai', 'cardsSection', {
      eyebrow: L('برامج الذكاء الاصطناعي للأفراد', 'AI Training Programs for Individuals'),
      title: L('اختر مساراً واحداً، أو اجمع عدة مسارات في خطة تعلمك', 'Pick one track, or combine several into your learning path'),
      min: 240,
      items: [
        ['الذكاء الاصطناعي في البحث والدراسة', 'ابحث أسرع، ولخّص المصادر، وحلّ المشكلات', 'AI for Research and Study', 'Research faster, summarize sources and learn smarter with AI'],
        ['التسويق بالذكاء الاصطناعي', 'خطط الحملات، واستهدف الجمهور، وحلل النتائج', 'AI Marketing', 'Plan campaigns, target audiences and analyze results with AI tools'],
        ['صناعة المحتوى بالذكاء الاصطناعي', 'اكتب وأنتج محتوى للسوشال ميديا والويب', 'AI Content Creation', 'Write, script and produce content for social media and the web'],
        ['التصميم بالذكاء الاصطناعي', 'صمم الصور والهوية البصرية والفيديو بالذكاء التوليدي', 'AI Design', 'Create visuals, brand assets and video with generative AI'],
        ['الأتمتة وسير العمل', 'أتمت المهام المتكررة واربط أدواتك ببعضها', 'AI Automation and Workflows', 'Automate repetitive tasks and connect your tools'],
        ['صناعة المنتجات بالذكاء الاصطناعي', 'حوّل فكرتك إلى منتج يعمل بالذكاء الاصطناعي', 'AI Product Creation', 'Turn an idea into a working AI-powered product'],
        ['التعلم العميق', 'افهم وابنِ نماذج الشبكات العصبية', 'Deep Learning', 'Understand and build neural network models'],
        ['بناء وكلاء الذكاء الاصطناعي (AI Agents)', 'صمم وكلاء أذكياء ينجزون المهام المتكررة لتتفرغ لعمل أكثر أهمية', 'AI Agent Building', 'Design and deploy AI agents that complete real tasks'],
        ['تطوير البرمجيات بالذكاء الاصطناعي', 'طوّر أسرع باستخدام مساعدات البرمجة الذكية', 'AI Software Development', 'Build software faster with AI coding assistants'],
        ['تنسيق المشاريع بالذكاء الاصطناعي', 'خطط وتابع وسلّم مشاريعك بكفاءة', 'AI Project Coordination', 'Plan, track and deliver projects with AI'],
        ['إدارة المشاريع البرمجية بالذكاء الاصطناعي', 'أدر فرق التطوير والـ Sprints', 'AI Software Project Management', 'Run software teams and sprints with AI support'],
        ['حل المشكلات بالذكاء الاصطناعي', 'حلل المشكلات واتخذ قرارات أفضل', 'AI Problem Solving', 'Use AI to analyze problems and make better decisions'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
      cta: { label: L('ابدأ مسار تعلمك', 'Start My Learning Path'), href: BOOK },
    }),
    sec(P, 'kd6tr-org', 'cardsSection', {
      anchor: 'organizations',
      eyebrow: L('للمؤسسات', 'For organizations'),
      title: L('تدريب يحرّك أرقامك', 'Training That Moves Your Numbers'),
      lead: T('ورش العمل العامة لا تغيّر الأداء. نصمم التدريب مع المؤسسة، لا لها: برامج مخصصة حول أهدافكم وفريقكم وسوقكم، ثم نقيس التغيير',
        'Generic workshops don’t change performance. We design the training with your organization, not for it: custom programs around your goals, your people and your market, then we measure what changes'),
      variant: 'check', min: 260,
      items: [
        ['تحليل الاحتياجات أولاً', 'نحدد فجوات المهارات في فريقك قبل تصميم أي جلسة', 'Needs analysis first', 'We map your team’s skill gaps before designing a single session'],
        ['للمؤسسات التعليمية', 'تصميم المناهج، وتدريب المعلمين، وبرامج تربط الطلاب بسوق العمل', 'For educational institutions', 'Curriculum design, teacher training and employability programs that connect students to the job market'],
        ['للمشاريع الصغيرة', 'تدريب عملي بتكلفة مناسبة في المبيعات والتسويق والأدوات الرقمية', 'For small businesses', 'Practical, budget-friendly training in sales, marketing and digital tools'],
        ['أثر قابل للقياس', 'مؤشرات أداء واضحة، وتقارير تقدم، ومتابعة بعد البرنامج', 'Measurable impact', 'Clear KPIs, progress reports and post-program follow-up'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
      foot: T('مناسب لـ: الشركات، والمدارس، والجامعات، والمنظمات غير الحكومية، والمشاريع الصغيرة', 'Ideal for: companies, schools, universities, NGOs and small businesses'),
    }),
    sec(P, 'kd6tr-cap', 'cardsSection', {
      eyebrow: L('برامج بناء القدرات للمؤسسات', 'Capacity Building Programs for Organizations'),
      title: L('برامج تبني قدرة مؤسستك من الداخل', 'Programs that build your organization’s capacity from within'),
      min: 260,
      items: [
        card({ t: L('التطوير المؤسسي بالذكاء الاصطناعي', 'AI Organizational Development'), d: T('جهّز هيكلك وعملياتك وفريقك للعمل بالذكاء الاصطناعي', 'Prepare your structure, processes and people to work with AI') }),
        card({ t: L('رحلة التحول بالذكاء الاصطناعي', 'AI Transformation Journey'), d: T('مسار موجّه من أول تطبيق إلى تبنٍّ شامل في المؤسسة', 'A guided path from first AI use cases to organization-wide adoption'), cta: L('الخدمة', 'The service'), href: '/programs/ai-transformation/' }),
        card({ t: L('بناء قسم الابتكار', 'Building an Innovation Department'), d: T('أسّس الفريق والعمليات والثقافة لابتكار مستمر', 'Set up the team, process and culture to innovate continuously'), cta: L('الخدمة', 'The service'), href: '/programs/innovation-department/' }),
        card({ t: L('التواجد الرقمي', 'Digital Presence'), d: T('حضور قوي ومتسق على موقعك ومنصات التواصل', 'Build a strong, consistent presence across your website and social channels'), cta: L('الخدمة', 'The service'), href: '/programs/digital-presence/' }),
        card({ t: L('فن سرد القصص (Storytelling)', 'Storytelling'), d: T('اروِ رسالتك وأثرك وعلامتك بطريقة لا تُنسى', 'Communicate your mission, impact and brand in a way people remember') }),
        card({ t: L('إدارة المشاريع الطبية بالذكاء الاصطناعي', 'AI Medical Project Management'), d: T('أدر المشاريع الصحية والطبية بأدوات ذكية', 'Manage healthcare and medical projects with AI tools') }),
      ],
      cta: { label: L('اطلب عرضاً مخصصاً', 'Request a Custom Proposal'), href: BOOK },
    }),
    sec(P, 'kd6tr-how', 'cardsSection', {
      eyebrow: L('الخطوات', 'The steps'),
      title: L('كيف يعمل التدريب في كلير أب؟', 'How Our Training Works'),
      variant: 'numbered', min: 200,
      items: [
        ['نكتشف', 'استشارة مجانية لفهم أهدافك', 'Discover', 'A free consultation to understand your goals'],
        ['نقيّم', 'نحدد فجوات المهارات وأسلوب التعلم', 'Assess', 'We identify skill gaps and learning style'],
        ['نصمم', 'برنامج مخصص، فردي أو جماعي', 'Design', 'A personalized program, individual or group'],
        ['ندرّب', 'جلسات عملية، حضورياً أو أونلاين', 'Train', 'Practical sessions, in person or online'],
        ['تنطلق', 'تخرج جاهزاً لسوق العمل، مع متابعة ودعم', 'Launch', 'You leave market-ready, with follow-up support'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6tr-why', 'cardsSection', {
      eyebrow: L('لماذا نحن', 'Why us'),
      title: L('لماذا تختار تدريب كلير أب؟', 'Why Clear Up Training?'),
      lead: T('في الشرق الأوسط وشمال أفريقيا، كان 30% من الشباب خارج التعليم والعمل والتدريب عام 2019 (منظمة العمل الدولية). المشكلة ليست في المواهب، بل في الفجوة بين ما يُدرَّس وما يطلبه السوق، وهذه الفجوة هي مجال عملنا',
        'In the Middle East and North Africa, 30% of young people were not in employment, education or training in 2019 (ILO). The problem isn’t talent. It’s the gap between what classrooms teach and what the market needs. That gap is exactly where we work'),
      variant: 'check', min: 240,
      items: [
        ['مخصص لا عام', 'كل برنامج مصمم للشخص أو الفريق', 'Personalized, not generic', 'Every program is tailored to the person or team'],
        ['عملي لا نظري', 'مهارات تستخدمها من اليوم الأول', 'Practical, not theoretical', 'Skills you use from day one'],
        ['جسر بين التعليم والعمل', 'برامج مبنية على احتياجات السوق', 'Bridging education and work', 'Programs built with the job market in mind'],
        ['ثنائي اللغة ومرن', 'عربي وإنجليزي، حضورياً وأونلاين', 'Bilingual and flexible', 'Arabic and English, in person and online'],
      ].map(([t, d, tE, dE]) => card({ t: L(t, tE), d: T(d, dE) })),
    }),
    sec(P, 'kd6tr-method', 'cardsSection', {
      eyebrow: L('منهجيتنا في التدريب', 'Our training method'),
      title: L('قبل التدريب، وأثناءه، وبعده', 'Before, during and after the training'),
      min: 280,
      items: [
        card({ t: L('قبل التدريب', 'Before the training'), bullets: [
          L('نفهم احتياجاتكم: نحلل أهدافكم وفجوات المهارات لدى فريقكم', 'We understand your needs: we analyze your goals and your team’s skill gaps'),
          L('نصمم التدريب: برنامج مخصص يناسب واقع عملكم', 'We design the training: a custom program that fits how you actually work')] }),
        card({ t: L('أثناء التدريب', 'During the training'), bullets: [
          L('التعلم بالمشاريع: يعمل المتدربون على مشاريع حقيقية من اليوم الأول', 'Project-based learning: trainees work on real projects from day one'),
          L('التعلم بالبناء: نبني نماذج أولية ونختبرها لاكتساب المهارة بالممارسة', 'Learning by building: we build and test prototypes to gain the skill through practice'),
          L('جرّب وتعلّم بسرعة: الخطأ فرصة للتعلم، مع تحسين مستمر عبر دورات قصيرة', 'Try and learn fast: mistakes are a chance to learn, with continuous improvement in short cycles'),
          L('التعلم من الأقران: زميل خبير يرافق كل متدرب، ومراجعات عمل جماعية', 'Peer learning: an experienced colleague alongside each trainee, and group work reviews'),
          L('التوجيه لا التلقين: المدرب يطرح الأسئلة ويمنح المتدرب حرية الوصول للحل', 'Coaching, not lecturing: the trainer asks questions and lets the trainee find the solution')] }),
        card({ t: L('بعد التدريب', 'After the training'), bullets: [
          L('تعلّم مستمر: مصادر ومراجع تدعم التطور الذاتي بعد البرنامج', 'Continuous learning: resources that support self-development after the program'),
          L('تحديات تطبيقية: هاكاثونات وفعاليات لتحويل المهارات إلى أفكار مبتكرة', 'Applied challenges: hackathons and events that turn skills into innovative ideas'),
          L('تغذية راجعة فورية: ملاحظات صريحة ومستمرة لتسريع تطوير الأداء', 'Instant feedback: honest, ongoing notes to speed up performance')] }),
      ],
    }),
    sec(P, 'kd6tr-stories', 'videoSection', {
      eyebrow: L('قصص متدربينا', 'Our trainees’ stories'),
      title: L('بأصواتهم: ما الذي تغيّر بعد التدريب', 'In their own words: what changed after the training'),
      items: [
        video(HER_VIDEOS[0], 'متدربة تحكي ما تعلّمته في البرنامج', 'A trainee on what she learned in the program'),
        video(HER_VIDEOS[1], 'متدربة تروي كيف غيّر البرنامج عملها', 'A trainee on how the program changed her work'),
        video(HER_VIDEOS[2], 'مشاركة تروي تجربتها', 'A participant shares her experience'),
      ],
    }),
    // the content file's example figures ({500+} …): hidden until ClearUp puts in its real ones
    stats(P, 'kd6tr-stats', L('التدريب بالأرقام', 'Training in numbers'), [
      ['[+500]', '[500+]', 'متدرب', 'trainees trained'],
      ['[85%]', '[85%]', 'نسبة إتمام', 'completion rate'],
      ['[+30]', '[30+]', 'مؤسسة', 'organizations served'],
      ['[4.8/5]', '[4.8/5]', 'متوسط التقييم', 'average rating'],
    ], true),
    faq(P, 'kd6tr-faq', L('أسئلة', 'Questions'), L('الأسئلة الشائعة', 'Frequently Asked Questions'), [
      ['ما الذي يميز تدريب كلير أب عن الدورات التدريبية العادية؟', 'الدورات العادية تقدم نفس المحتوى للجميع. في كلير أب نبدأ بتقييم مهاراتك وأهدافك، ثم نصمم برنامجاً مخصصاً يركز على المهارات العملية التي يطلبها سوق العمل',
        'What makes Clear Up training different from regular courses?', 'Regular courses give everyone the same content. Clear Up starts with an assessment of your skills and goals, then designs a personalized program focused on practical, job-ready skills'],
      ['لمن برامجكم التدريبية؟', 'نخدم فئتين: الأفراد (طلاب، وخريجون، وباحثون عن عمل، ومن يغيّرون مسارهم) والمؤسسات (شركات، ومدارس، وجامعات، ومنظمات، ومشاريع صغيرة)',
        'Who are your training programs for?', 'We train two groups: individuals (students, graduates, job seekers and career changers) and organizations (companies, schools, universities, NGOs and small businesses)'],
      ['هل تقدمون دورات أونلاين؟', 'نعم. كل برامجنا متاحة حضورياً أو أونلاين أو بشكل مدمج، لتتعلم من أي مكان',
        'Do you offer online training?', 'Yes. Every program is available in person, online or in a hybrid format, so you can learn from anywhere'],
      ['ما المهارات التي تدربون عليها؟', 'للأفراد نركز على الذكاء الاصطناعي التطبيقي: البحث، والتسويق، وصناعة المحتوى، والتصميم، والأتمتة، وصناعة المنتجات، والتعلم العميق، وبناء الوكلاء الأذكياء، وتطوير البرمجيات، وإدارة المشاريع، وحل المشكلات. وللمؤسسات: التطوير المؤسسي بالذكاء الاصطناعي، والتحول بالذكاء الاصطناعي، وبناء قسم الابتكار، والتواجد الرقمي، وسرد القصص، وإدارة المشاريع الطبية بالذكاء الاصطناعي',
        'What skills do you teach?', 'For individuals, we focus on applied AI: research, marketing, content creation, design, automation, product creation, deep learning, AI agents, software development, project management and problem solving. For organizations, we offer AI organizational development, AI transformation, innovation department setup, digital presence, storytelling and AI medical project management'],
      ['هل يمكنكم تصميم برنامج تدريب لشركتي؟', 'نعم. نجري تحليلاً لاحتياجات فريقك، ثم نبني برنامجاً مخصصاً بأهداف واضحة ونتائج قابلة للقياس',
        'Can you design a training program for my company?', 'Yes. We run a needs analysis with your team, then build a custom program with clear objectives and measurable results'],
      ['هل يحصل المتدرب على شهادة؟', 'نعم، يحصل المتدرب على شهادة من كلير أب بعد إتمام البرنامج',
        'Do trainees receive a certificate?', 'Yes. Trainees receive a Clear Up certificate after completing their program'],
    ]),
    band(P, 'kd6tr-band', ['جاهز تنطلق', 'نحو سوق العمل؟'], ['Ready to Become', 'Market-Ready?'],
      'سواء كنت تبني مسيرتك أو فريقك، يجب أن يناسبك تدريبك. لنصممه معاً', 'Whether you’re building your career or your team, your training should fit you. Let’s design it together',
      { cta: L(...CONSULT) }),
  ];
}
