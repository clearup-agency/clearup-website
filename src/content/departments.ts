/* The six «الحلول» departments (recruitment added Dec 6, 2026), each with its own page at /<lang>/programs/<slug>/ (Nov 29, 2026 — Mohamed's
   GEO brief: one page per department, written so AI answers can understand and quote it).
   ONE data file, ONE template (src/components/v3/DepartmentPage.tsx). The Arabic is the brief's text as given;
   the English is ClearUp's translation of it.
   Text in [square brackets] is a real fact we haven't received yet — kept as written, never invented:
   - a `stat` or `quote` with a «[» anywhere is not shown and not put in the structured data;
   - an FAQ answer with a «[» is shown (the bracket as a striped «to fill» chip) but left out of FAQPage.
   `updatedAt` = the page's «آخر تحديث» and its sitemap lastmod — change it whenever a department's text changes. */

export type L = { ar: string; en: string };
export type Dept = {
  slug: string;
  name: L;
  h1: L;
  summary: L;
  before: L;
  after: L;
  problems: L[];
  steps: { t: L; d: L }[];
  programs: { name: L; line: L }[];
  stat?: { value: L; label: L; source: L };
  quote?: { text: L; name: L; role: L; org: L };
  faq: { q: L; a: L }[];
  updatedAt: string;
  /** page texts the admin changed (only those that differ from DEPT_COPY) */
  copy?: Partial<Record<DeptCopyKey, L>>;
};

/** the page texts (headings, buttons, the «who is it for» line, the closing band) editable per department */
export const DEPT_COPY_EDITABLE = ['transform', 'book', 'hChange', 'before', 'after', 'hProblems', 'hSteps', 'hPrograms', 'programCta', 'hResults', 'hFit', 'fit', 'hFaq', 'ctaTitle', 'ctaLead', 'whatsapp', 'byline', 'home', 'solutions', 'tabsLabel'] as const;
export type DeptCopyKey = (typeof DEPT_COPY_EDITABLE)[number];

const l = (ar: string, en: string): L => ({ ar, en });
const UPDATED = '2026-11-29';

export const DEPARTMENTS: Dept[] = [
  {
    slug: 'operations',
    name: l('العمليات', 'Operations'),
    h1: l('أتمتة العمليات في المؤسسات غير الربحية', 'Process automation for non-profit organizations'),
    summary: l(
      'أتمتة العمليات من كلير أب حلٌّ يحوّل المراسلات والمحاضر وإدخال البيانات اليدوي في المؤسسات غير الربحية بغزة وفلسطين إلى مهام مؤتمتة بالذكاء الاصطناعي، فيصل كل طلب إلى المسؤول عنه تلقائياً، ويوفّر فريق المؤسسة حتى 75% من الوقت الذي كان يضيع في المهام المتكررة.',
      'Process automation from Clear Up turns the correspondence, minutes and manual data entry of non-profit organizations in Gaza and Palestine into AI-automated tasks, so every request reaches the person responsible automatically and the team saves up to 75% of the time once lost to repetitive tasks.',
    ),
    before: l('مراسلات ومحاضر وإدخال بيانات يدوي، وطلبات تضيع بين الموظفين', 'Correspondence, minutes and manual data entry, and requests lost between staff'),
    after: l('مهام متكررة مؤتمتة، كل طلب يصل لصاحبه، وتوفير حتى 75% من الوقت', 'Repetitive tasks automated, every request reaching the right person, and up to 75% of time saved'),
    problems: [
      l('طلبات تصل عبر البريد والواتساب والورق، ولا يعرف أحد أين وصلت', 'Requests arrive by email, WhatsApp and paper, and no one knows where they’ve got to'),
      l('البيانات نفسها تُكتب أكثر من مرة في جداول مختلفة', 'The same data is typed more than once into different spreadsheets'),
      l('محاضر الاجتماعات والتقارير الدورية تأخذ ساعات من وقت الفريق', 'Meeting minutes and regular reports take hours of the team’s time'),
      l('عند الأزمات يتأخر القرار لغياب صورة واضحة عن الوضع', 'In a crisis, decisions are delayed because there’s no clear picture of the situation'),
    ],
    steps: [
      { t: l('تشخيص', 'Diagnosis'), d: l('نحصر المهام المتكررة ومسار كل طلب داخل المؤسسة.', 'We map the repetitive tasks and the path every request takes inside the organization.') },
      { t: l('تصميم المسار', 'Designing the flow'), d: l('نوحّد الطلبات في نموذج واحد ونحدد صاحب كل خطوة.', 'We bring requests into one form and set who owns each step.') },
      { t: l('أتمتة', 'Automation'), d: l('نبني الأتمتة بالذكاء الاصطناعي: توجيه، تذكير، محاضر وتقارير.', 'We build the AI automation: routing, reminders, minutes and reports.') },
      { t: l('تدريب ومتابعة', 'Training and follow-up'), d: l('ندرّب الفريق ونقيس الوقت الموفَّر بعد التطبيق.', 'We train the team and measure the time saved after rollout.') },
    ],
    programs: [
      { name: l('أتمتة العمليات والتحول الرقمي', 'Process automation & digital transformation'), line: l('وقت فريقك للرسالة، لا للورق.', 'Your team’s time for the mission, not paperwork.') },
      { name: l('التنبؤ بالأزمات والاستجابة الذكية', 'Crisis forecasting & smart response'), line: l('استعدّ قبل الأزمة، واستجب أسرع حين تقع.', 'Prepare before the crisis, respond faster when it hits.') },
    ],
    stat: { value: l('حتى 75%', 'Up to 75%'), label: l('توفير في وقت المهام المتكررة', 'saved on the time spent on repetitive tasks'), source: l('[مؤسسة / مشروع / سنة]', '[Organization / project / year]') },
    quote: { text: l('[اقتباس حقيقي]', '[A real quote]'), name: l('[الاسم]', '[Name]'), role: l('[المنصب]', '[Role]'), org: l('[المؤسسة]', '[Organization]') },
    faq: [
      { q: l('ما هي أتمتة العمليات في المؤسسات غير الربحية؟', 'What is process automation in non-profit organizations?'),
        a: l('هي تحويل المهام المتكررة، مثل استقبال الطلبات وكتابة المحاضر وإدخال البيانات، إلى خطوات تنفّذها الأنظمة تلقائياً، ليتفرغ الفريق لعمل المؤسسة الأساسي.', 'It means turning repetitive tasks, such as receiving requests, writing minutes and entering data, into steps that systems carry out automatically, so the team is free for the organization’s core work.') },
      { q: l('كم من الوقت توفّر الأتمتة فعلياً؟', 'How much time does automation actually save?'),
        a: l('يصل التوفير إلى 75% من وقت المهام المتكررة، ويختلف حسب حجم المؤسسة وعدد العمليات المؤتمتة. [أضف مثالاً من مؤسسة حقيقية]', 'Savings reach up to 75% of the time spent on repetitive tasks, depending on the organization’s size and how many processes are automated. [Add an example from a real organization]') },
      { q: l('هل تحتاج المؤسسة فريقاً تقنياً؟', 'Does the organization need a technical team?'),
        a: l('لا. [اشرح ما تتولاه كلير أب من بناء وتدريب ودعم]', 'No. [Explain what Clear Up handles: building, training and support]') },
      { q: l('هل يعمل الحل مع ضعف الإنترنت في غزة؟', 'Does the solution work with Gaza’s weak internet?'),
        a: l('[الإجابة الفعلية]', '[The actual answer]') },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: 'finance',
    name: l('المالية', 'Finance'),
    h1: l('الإدارة المالية والتقارير الذكية للمؤسسات غير الربحية', 'Financial management and smart reporting for non-profit organizations'),
    summary: l(
      'حل المالية من كلير أب يساعد المؤسسات غير الربحية في غزة وفلسطين على توثيق كل دولار وإصدار تقارير مالية دقيقة في موعدها للممولين، عبر أنظمة تقارير ذكية وحوكمة مالية مدعومة بالذكاء الاصطناعي.',
      'Clear Up’s finance solution helps non-profit organizations in Gaza and Palestine document every dollar and deliver accurate, on-time financial reports to funders, through smart reporting systems and AI-supported financial governance.',
    ),
    before: l('تقارير مالية تُجمع يدوياً من جداول متفرقة، وتتأخر عن موعد الممول', 'Financial reports pieced together by hand from scattered spreadsheets, and late for the funder’s deadline'),
    after: l('كل دولار موثّق قبل أن يسأل الممول، وتقارير دقيقة في موعدها', 'Every dollar documented before the funder asks, and accurate reports on time'),
    problems: [
      l('تقارير الممولين تُجهَّز في اللحظة الأخيرة', 'Funder reports are prepared at the last minute'),
      l('المصروفات موزعة على ملفات وجداول لا تتطابق', 'Expenses are spread across files and spreadsheets that don’t match'),
      l('صعوبة الإجابة السريعة عن أسئلة التدقيق', 'It’s hard to answer audit questions quickly'),
      l('كل ممول يطلب صيغة تقرير مختلفة', 'Every funder asks for a different report format'),
    ],
    steps: [
      { t: l('تشخيص', 'Diagnosis'), d: l('نراجع مسار المصروفات والتقارير الحالي.', 'We review how expenses and reports flow today.') },
      { t: l('توحيد البيانات', 'Unifying the data'), d: l('نجمع الحركات المالية في مصدر واحد موثّق.', 'We bring financial transactions into one documented source.') },
      { t: l('تقارير ذكية', 'Smart reports'), d: l('نؤتمت قوالب التقارير حسب متطلبات كل ممول.', 'We automate report templates to each funder’s requirements.') },
      { t: l('حوكمة ومتابعة', 'Governance and follow-up'), d: l('نضع ضوابط التوثيق والموافقات ونتابع التطبيق.', 'We set documentation and approval controls and follow their use.') },
    ],
    programs: [
      { name: l('إدارة التقارير الذكية', 'Smart report management'), line: l('تقارير دقيقة في موعدها، تبني ثقة الممول.', 'Accurate, on-time reports that build funder trust.') },
      { name: l('الحوكمة المالية الذكية', 'Smart financial governance'), line: l('كل دولار موثّق، قبل أن يسأل الممول.', 'Every dollar documented, before the funder asks.') },
    ],
    stat: { value: l('[رقم]', '[Figure]'), label: l('[نتيجة قابلة للقياس]', '[A measurable result]'), source: l('[ ]', '[ ]') },
    faq: [
      { q: l('ما هي الحوكمة المالية الذكية؟', 'What is smart financial governance?'), a: l('[تعريف في جملتين]', '[A two-sentence definition]') },
      { q: l('كيف تساعد التقارير الذكية في كسب ثقة الممول؟', 'How do smart reports help win funder trust?'), a: l('[الإجابة]', '[The answer]') },
      { q: l('هل يتوافق الحل مع متطلبات الممولين الدوليين؟', 'Does the solution meet international funders’ requirements?'), a: l('[الإجابة]', '[The answer]') },
      { q: l('هل نحتاج تغيير النظام المحاسبي الحالي؟', 'Do we need to change our current accounting system?'), a: l('[الإجابة]', '[The answer]') },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: 'monitoring-evaluation',
    name: l('المراقبة والتقييم', 'Monitoring & evaluation'),
    h1: l('المتابعة والتقييم وقياس الأثر للمؤسسات غير الربحية', 'Monitoring, evaluation and impact measurement for non-profit organizations'),
    summary: l(
      'حل المراقبة والتقييم من كلير أب يساعد المؤسسات غير الربحية في غزة وفلسطين على قياس التغيير الحقيقي الذي تحدثه برامجها، لا عدّ الأنشطة فقط، ويدعم مجالس الإدارة بقرارات مبنية على البيانات.',
      'Clear Up’s monitoring and evaluation solution helps non-profit organizations in Gaza and Palestine measure the real change their programmes make, not just count activities, and supports boards with data-based decisions.',
    ),
    before: l('نعدّ الأنشطة والمستفيدين، ولا نملك دليلاً واضحاً على التغيير', 'We count activities and beneficiaries, with no clear evidence of change'),
    after: l('مؤشرات أثر واضحة، وقرارات مجلس إدارة مبنية على بيانات', 'Clear impact indicators, and board decisions built on data'),
    problems: [
      l('التقارير تذكر عدد الأنشطة لا أثرها', 'Reports list how many activities took place, not their impact'),
      l('البيانات الميدانية تُجمع ورقياً وتصل متأخرة', 'Field data is collected on paper and arrives late'),
      l('مجلس الإدارة يقرر بالتقدير لا بالأرقام', 'The board decides by estimate, not by numbers'),
      l('صعوبة إثبات الأثر عند طلب تمويل جديد', 'Impact is hard to prove when applying for new funding'),
    ],
    steps: [
      { t: l('تشخيص', 'Diagnosis'), d: l('نراجع الأهداف والمؤشرات الحالية للبرامج.', 'We review the programmes’ current goals and indicators.') },
      { t: l('إطار قياس', 'A measurement framework'), d: l('نبني مؤشرات أثر واضحة وأدوات جمع بيانات رقمية.', 'We build clear impact indicators and digital data collection tools.') },
      { t: l('لوحات متابعة', 'Dashboards'), d: l('نحوّل البيانات إلى لوحات يفهمها الفريق والمجلس.', 'We turn the data into dashboards the team and the board understand.') },
      { t: l('مراجعة دورية', 'Regular review'), d: l('نتابع النتائج ونحدّث المؤشرات مع الفريق.', 'We follow the results and update the indicators with the team.') },
    ],
    programs: [
      { name: l('المتابعة والتقييم وقياس الأثر', 'Monitoring, evaluation & impact measurement'), line: l('لا تكتفِ بعدّ الأنشطة، بل أثبت التغيير.', 'Don’t just count activities — prove the change.') },
      { name: l('الحوكمة ودعم مجلس الإدارة', 'Governance & board support'), line: l('حوكمة مبنية على البيانات، لا على التخمين.', 'Governance built on data, not guesswork.') },
    ],
    stat: { value: l('[رقم]', '[Figure]'), label: l('[نتيجة قابلة للقياس]', '[A measurable result]'), source: l('[ ]', '[ ]') },
    faq: [
      { q: l('ما الفرق بين المتابعة والتقييم وقياس الأثر؟', 'What’s the difference between monitoring, evaluation and impact measurement?'), a: l('[الإجابة]', '[The answer]') },
      { q: l('ما المؤشرات التي يمكن قياسها؟', 'Which indicators can be measured?'), a: l('[الإجابة]', '[The answer]') },
      { q: l('كيف تُجمع البيانات الميدانية؟', 'How is field data collected?'), a: l('[الإجابة]', '[The answer]') },
      { q: l('كيف يستفيد مجلس الإدارة؟', 'How does the board benefit?'), a: l('[الإجابة]', '[The answer]') },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: 'donations',
    name: l('جذب التبرعات', 'Fundraising'),
    h1: l('جذب التبرعات وإدارة علاقات الممولين للمؤسسات غير الربحية', 'Fundraising and funder relationship management for non-profit organizations'),
    summary: l(
      'حل جذب التبرعات من كلير أب يساعد المؤسسات غير الربحية في غزة وفلسطين على بناء علاقة مستمرة مع الممولين والمتبرعين، وتحويل إنجازاتها إلى قصص أثر مقنعة تحمي سمعة المؤسسة.',
      'Clear Up’s fundraising solution helps non-profit organizations in Gaza and Palestine build an ongoing relationship with funders and donors, and turn their achievements into persuasive impact stories that protect the organization’s reputation.',
    ),
    before: l('تواصل موسمي مع المتبرعين، وإنجازات لا تتحول إلى قصص', 'Seasonal contact with donors, and achievements that never become stories'),
    after: l('علاقة مستمرة مع الممولين، وقصص أثر تُقنع وتحمي اسم المؤسسة', 'An ongoing relationship with funders, and impact stories that persuade and protect the organization’s name'),
    problems: [
      l('التواصل مع المتبرع يبدأ وينتهي مع الحملة', 'Contact with donors starts and ends with the campaign'),
      l('بيانات الممولين موزعة ولا يوجد سجل واضح للتواصل', 'Funder data is scattered, with no clear record of contact'),
      l('إنجازات كبيرة لا تُروى بطريقة تقنع', 'Big achievements aren’t told in a persuasive way'),
      l('غياب خطة لحماية السمعة عند الأزمات', 'There’s no plan to protect the organization’s reputation in a crisis'),
    ],
    steps: [
      { t: l('تشخيص', 'Diagnosis'), d: l('نراجع قاعدة المتبرعين وقنوات التواصل الحالية.', 'We review your donor base and current communication channels.') },
      { t: l('نظام علاقات', 'A relationship system'), d: l('نبني سجلاً موحداً للممولين ومسار تواصل مستمر.', 'We build one funder record and an ongoing communication path.') },
      { t: l('قصص الأثر', 'Impact stories'), d: l('نحوّل نتائج البرامج إلى قصص ومحتوى مقنع.', 'We turn programme results into persuasive stories and content.') },
      { t: l('متابعة', 'Follow-up'), d: l('نقيس التفاعل ونحدّث الخطة مع الفريق.', 'We measure engagement and update the plan with the team.') },
    ],
    programs: [
      { name: l('إدارة علاقات الممولين والمتبرعين', 'Funder & donor relations management'), line: l('علاقة مستمرة، لا تواصل موسمي.', 'An ongoing relationship, not seasonal contact.') },
      { name: l('قصص الأثر وحماية السمعة', 'Impact stories & reputation protection'), line: l('حوّل إنجازاتك إلى قصص تُقنع، واحمِ اسم مؤسستك.', 'Turn your achievements into stories that persuade, and protect your organization’s name.') },
    ],
    stat: { value: l('[رقم]', '[Figure]'), label: l('[نتيجة قابلة للقياس]', '[A measurable result]'), source: l('[ ]', '[ ]') },
    faq: [
      { q: l('كيف تحافظ المؤسسة على علاقة مستمرة مع المتبرعين؟', 'How can an organization keep an ongoing relationship with donors?'), a: l('[الإجابة]', '[The answer]') },
      { q: l('ما هي قصة الأثر؟ وكيف تُكتب؟', 'What is an impact story, and how is it written?'), a: l('[الإجابة]', '[The answer]') },
      { q: l('هل تضمن كلير أب حصول المؤسسة على تبرعات؟', 'Does Clear Up guarantee the organization will receive donations?'), a: l('لا يمكن ضمان قرار الممول، لكن [ما الذي يتحسن فعلاً].', 'No one can guarantee a funder’s decision, but [what actually improves].') },
      { q: l('كيف تُحمى سمعة المؤسسة في الأزمات؟', 'How is the organization’s reputation protected in a crisis?'), a: l('[الإجابة]', '[The answer]') },
    ],
    updatedAt: UPDATED,
  },
  {
    slug: 'funding-efficiency',
    name: l('كفاءة التمويل', 'Funding efficiency'),
    h1: l('جاهزية التمويل وكتابة المقترحات للمؤسسات غير الربحية', 'Funding readiness and proposal writing for non-profit organizations'),
    summary: l(
      'حل كفاءة التمويل من كلير أب يرافق المؤسسات غير الربحية في غزة وفلسطين من رصد فرصة التمويل حتى توقيع المنحة، عبر تجهيز المؤسسة وكتابة مقترحات قوية بمساعدة الذكاء الاصطناعي.',
      'Clear Up’s funding efficiency solution accompanies non-profit organizations in Gaza and Palestine from spotting a funding opportunity to signing the grant, by getting the organization ready and writing strong proposals with the help of AI.',
    ),
    before: l('فرص تمويل تفوت، ومقترحات تُكتب على عجل قبل الموعد النهائي', 'Funding opportunities missed, and proposals rushed out before the deadline'),
    after: l('مسار واضح من رصد الفرصة حتى توقيع المنحة', 'A clear path from spotting the opportunity to signing the grant'),
    problems: [
      l('فرص تمويل مناسبة لا تُكتشف في وقتها', 'Suitable funding opportunities aren’t found in time'),
      l('المقترحات تُكتب من الصفر في كل مرة', 'Proposals are written from scratch every time'),
      l('وثائق المؤسسة غير جاهزة عند الطلب', 'The organization’s documents aren’t ready when asked for'),
      l('ضعف ربط المقترح بأثر مثبت', 'Proposals are weakly linked to proven impact'),
    ],
    steps: [
      { t: l('تشخيص الجاهزية', 'Readiness diagnosis'), d: l('نقيّم وثائق المؤسسة وجاهزيتها للتمويل.', 'We assess the organization’s documents and readiness for funding.') },
      { t: l('رصد الفرص', 'Tracking opportunities'), d: l('نتابع فرص التمويل المناسبة لقطاع المؤسسة.', 'We follow the funding opportunities that suit the organization’s sector.') },
      { t: l('كتابة المقترح', 'Writing the proposal'), d: l('نكتب المقترح ونربطه بأثر وبيانات حقيقية.', 'We write the proposal and link it to real impact and data.') },
      { t: l('حتى التوقيع', 'Through to signing'), d: l('نتابع مع الممول حتى توقيع المنحة.', 'We follow up with the funder until the grant is signed.') },
    ],
    programs: [
      { name: l('جاهزية التمويل وكتابة المقترحات', 'Funding readiness & proposal writing'), line: l('من رصد الفرصة حتى توقيع المنحة.', 'From spotting the opportunity to signing the grant.') },
    ],
    stat: { value: l('[رقم]', '[Figure]'), label: l('[نتيجة قابلة للقياس، مثل عدد المنح الموقّعة]', '[A measurable result, such as the number of grants signed]'), source: l('[ ]', '[ ]') },
    faq: [
      { q: l('ما معنى جاهزية المؤسسة للتمويل؟', 'What does it mean for an organization to be funding-ready?'), a: l('[الإجابة]', '[The answer]') },
      { q: l('كيف يساعد الذكاء الاصطناعي في كتابة المقترحات؟', 'How does AI help with writing proposals?'), a: l('[الإجابة]', '[The answer]') },
      { q: l('ما المؤسسات المؤهلة للبرنامج؟', 'Which organizations are eligible for the programme?'),
        a: l('مؤسسات مسجلة عمرها سنتان على الأقل وحصلت على منحة خلال آخر سنتين. [تأكد من الشروط]', 'Registered organizations at least two years old that received a grant in the last two years. [Confirm the conditions]') },
      { q: l('كم تستغرق المرافقة حتى التوقيع؟', 'How long does the support take until signing?'), a: l('[الإجابة]', '[The answer]') },
    ],
    updatedAt: UPDATED,
  },
  // Dec 6, 2026: the sixth solution (Mohamed: «التوظيف (جديد)»). No figure or quote yet: none is invented.
  {
    slug: 'recruitment',
    name: l('التوظيف', 'Recruitment'),
    h1: l('التوظيف الذكي للمؤسسات والشركات', 'Smart recruitment for organizations and businesses'),
    summary: l(
      'حل التوظيف من كلير أب ينظّم رحلة التوظيف في المؤسسات والشركات بغزة وفلسطين بالذكاء الاصطناعي: من كتابة الوصف الوظيفي، إلى فرز الطلبات بمعايير معلنة، وجدولة المقابلات وتوثيقها، وحتى أول أسبوع للموظف الجديد. النظام يرتّب ويقترح، والقرار يبقى لفريقكم.',
      'Clear Up’s recruitment solution organizes the hiring journey of organizations and businesses in Gaza and Palestine with AI: from writing the job description, to screening applications against published criteria, scheduling and documenting interviews, through to the new hire’s first week. The system sorts and suggests; the decision stays with your team.',
    ),
    before: l('مئات الطلبات تُقرأ يدوياً، ومقابلات بلا معايير موحّدة، وشهور حتى يُملأ الشاغر', 'Hundreds of applications read by hand, interviews without shared criteria, and months to fill a role'),
    after: l('فرز أولي بمعايير معلنة خلال أيام، ومقابلات موحّدة وموثّقة، وموظف جديد يبدأ بخطة واضحة', 'A first screening against published criteria within days, consistent documented interviews, and a new hire who starts with a clear plan'),
    problems: [
      l('إعلان وظيفة واحد يجلب مئات الطلبات، ولا وقت لقراءتها كلها بعناية', 'One job ad brings hundreds of applications, with no time to read them all carefully'),
      l('كل عضو في لجنة المقابلة يقيّم بطريقته، فيصعب الدفاع عن القرار أمام المانح أو الإدارة', 'Every interview panel member scores in their own way, so the decision is hard to defend to the funder or the board'),
      l('الشاغر يبقى مفتوحاً أسابيع، والمشروع ينتظر', 'A role stays open for weeks while the project waits'),
      l('الموظف الجديد يبدأ بلا خطة، ويأخذ شهوراً حتى ينتج', 'A new hire starts without a plan and takes months to become productive'),
    ],
    steps: [
      { t: l('تشخيص', 'Diagnosis'), d: l('نراجع رحلة التوظيف عندكم من الشاغر حتى أول شهر، ونحدد أين يضيع الوقت.', 'We review your hiring journey from the vacancy to the first month and find where time is lost.') },
      { t: l('معايير واضحة', 'Clear criteria'), d: l('نكتب مع الإدارة الوصف الوظيفي ومعايير التقييم وأوزانها قبل نشر الإعلان.', 'With management we write the job description and the scoring criteria and their weights before the ad goes out.') },
      { t: l('أتمتة الفرز والمقابلات', 'Automating screening and interviews'), d: l('نبني نظاماً يفرز الطلبات على المعايير، ويقترح القائمة القصيرة، وينظّم المقابلات ونماذج التقييم. فريقكم يراجع ويقرر.', 'We build a system that screens applications against the criteria, suggests the shortlist and organizes interviews and scoring forms. Your team reviews and decides.') },
      { t: l('الاستقبال والتدريب', 'Onboarding and training'), d: l('خطة أول 30 يوماً لكل موظف جديد، وندرّب فريق الموارد البشرية على تشغيل النظام.', 'A first-30-days plan for every new hire, and we train your HR team to run the system.') },
    ],
    programs: [
      { name: l('التوظيف الذكي والموارد البشرية', 'Smart recruitment & HR'), line: l('الشخص المناسب أسرع، بقرار تستطيع الدفاع عنه.', 'The right person, faster, with a decision you can defend.') },
    ],
    faq: [
      { q: l('هل يتخذ الذكاء الاصطناعي قرار التوظيف؟', 'Does AI make the hiring decision?'),
        a: l('لا. النظام يفرز الطلبات على معايير تضعونها أنتم ويقترح قائمة قصيرة مع سبب كل ترشيح، ولجنة التوظيف تراجع وتقرر. كل خطوة موثّقة.', 'No. The system screens applications against criteria you set and suggests a shortlist with the reason for each pick; the hiring panel reviews and decides. Every step is documented.') },
      { q: l('كيف تضمنون عدالة الفرز؟', 'How do you keep screening fair?'),
        a: l('المعايير وأوزانها مكتوبة ومعلنة قبل فتح الطلبات، ولا يدخل الفرز ما لا علاقة له بالوظيفة كالاسم أو العمر أو الحالة الاجتماعية، ونراجع النتائج مع فريقكم قبل اعتمادها.', 'The criteria and their weights are written and published before applications open, nothing unrelated to the job (such as name, age or marital status) goes into the screening, and we review the results with your team before they’re approved.') },
      { q: l('هل يناسب الحل المؤسسات والشركات معاً؟', 'Does it suit both organizations and businesses?'),
        a: l('نعم. يناسب المؤسسات غير الربحية التي توظّف على مشاريع ممولة وتحتاج قرارات موثّقة أمام المانح، والشركات والمنشآت التجارية التي تريد ملء الشواغر أسرع وبجودة أعلى.', 'Yes. It suits non-profits hiring for funded projects who need decisions documented for the funder, and companies and businesses that want to fill roles faster and better.') },
      { q: l('ماذا عن خصوصية بيانات المتقدمين؟', 'What about applicants’ data privacy?'),
        a: l('البيانات تبقى في أنظمتكم وتحت صلاحيات فريقكم، ولا تُستخدم إلا لغرض الوظيفة التي تقدّم لها الشخص، مع سياسة استخدام مكتوبة.', 'The data stays in your systems under your team’s permissions and is used only for the role the person applied for, under a written usage policy.') },
    ],
    copy: {
      fit: l('يناسب المؤسسات غير الربحية والشركات والمنشآت التجارية في غزة وفلسطين التي توظّف أكثر من مرة في السنة، وتريد قرارات توظيف أسرع وموثّقة.', 'It suits non-profits, companies and businesses in Gaza and Palestine that hire more than once a year and want faster, documented hiring decisions.'),
      ctaTitle: l('ابدأ بالشاغر القادم: نجهّز معكم معاييره قبل أن تنشروا الإعلان', 'Start with your next vacancy: we set its criteria with you before the ad goes out'),
    },
    updatedAt: '2026-12-06',
  },
];

/** The words every department page shares (headings use {name}). */
export const DEPT_COPY = {
  home: l('الرئيسية', 'Home'),
  solutions: l('الخدمات', 'Services'),
  badge: l('القسم', 'Department'),
  summaryLabel: l('الخلاصة', 'In short'),
  transform: l('حوّل هذا القسم', 'Transform this department'),
  book: l('احجز جلسة التشخيص المجانية', 'Book the free diagnosis session'),
  byline: l('إعداد: فريق كلير أب · آخر تحديث:', 'By the Clear Up team · Last updated:'),
  tabsLabel: l('أقسام التحول بالذكاء الاصطناعي', 'AI transformation departments'),
  hChange: l('ما الذي يتغير في قسم {name}؟', 'What changes in {name}?'),
  before: l('قبل', 'Before'),
  after: l('بعد (مخرج متوقع)', 'After (expected output)'),
  hProblems: l('ما المشكلة التي يحلّها هذا القسم؟', 'What problem does this department solve?'),
  hSteps: l('كيف تعمل كلير أب على قسم {name}؟', 'How does Clear Up work on {name}?'),
  hPrograms: l('البرامج المرتبطة بقسم {name}', 'Programmes linked to {name}'),
  programCta: l('تفاصيل البرنامج', 'Programme details'),
  hResults: l('ما النتائج المتوقعة؟', 'What results can you expect?'),
  source: l('المصدر:', 'Source:'),
  hFit: l('لمن يناسب هذا الحل؟', 'Who is this solution for?'),
  fit: l('يناسب المؤسسات غير الربحية المسجلة في غزة وفلسطين التي [معيار واضح].', 'It suits registered non-profit organizations in Gaza and Palestine that [a clear criterion].'),
  hFaq: l('أسئلة شائعة عن قسم {name}', 'Frequently asked questions about {name}'),
  ctaTitle: l('ابدأ بتحويل قسم {name} في مؤسستك', 'Start transforming {name} in your organization'),
  ctaLead: l('جلسة تشخيص مجانية نحدد فيها أين يضيع وقت فريقك وما الذي يمكن تحسينه أولاً.', 'A free diagnosis session where we pinpoint where your team’s time is lost and what can be improved first.'),
  whatsapp: l('تحدّث معنا على واتساب', 'Talk to us on WhatsApp'),
  readMore: l('اقرأ المزيد عن قسم {name}', 'Read more about {name}'),
  // Dec 7, 2026 (approved board 8): «أين يقف قسمك؟» (the removal test opened on this department) and «القسم التالي»
  hLevels: l('أين يقف قسم {name} اليوم؟', 'Where does {name} stand today?'),
  levelsLead: l('حرّك المؤشر بين المستويات الثلاثة، وانظر من ينجز العمل في كل مستوى، وماذا يحدث لو حذفت الذكاء الاصطناعي.', 'Move the slider across the three levels and see who does the work at each one, and what happens if you removed AI.'),
  next: l('القسم التالي', 'Next department'),
  brand: l('كلير أب', 'Clear Up'),
  areaServed: l('غزة، فلسطين', 'Gaza, Palestine'),
  audience: l('المؤسسات غير الربحية', 'Non-profit organizations'),
};

/** The four sectors, each a link to its page. */
export const DEPT_SECTORS: { slug: string; name: L }[] = [
  { slug: 'development', name: l('التنموية', 'Development') },
  { slug: 'education', name: l('التعليمية والمدارس', 'Education & schools') },
  { slug: 'relief', name: l('الإغاثية', 'Relief') },
  { slug: 'health', name: l('الصحية', 'Health') },
  { slug: 'commercial', name: l('المنشآت التجارية', 'Businesses') },
];

export const deptBySlug = (slug: string) => DEPARTMENTS.find((d) => d.slug === slug) ?? null;
/** the department whose name (either language) is this tab's name on the Programs page */
export const deptByName = (name: string) => DEPARTMENTS.find((d) => d.name.ar === name.trim() || d.name.en === name.trim()) ?? null;
