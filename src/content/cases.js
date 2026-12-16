/**
 * دراسات الحالة — كل دراسة صفحة لحالها:  /work/<slug>/  و  /ar/work/<slug>/
 *
 * results: الأرقام. أي رقم قيمته فاضية ('') ما بيطلع بالصفحة.
 *          لما يصير عندك الرقم الحقيقي، اكتبه بخانة v (مثلاً '1.2M' أو '+35%') وبيطلع لحاله.
 * works:   أسماء الأعمال من works.js. الأول بيطلع كبير بأول الصفحة.
 */
export const cases = [
  {
    slug: 'longi',
    client: 'LONGi',
    year: 2026,
    title: { en: 'Hi-MO X10 Launch Visuals', ar: 'إطلاق Hi-MO X10' },
    lede: {
      en: 'Two key visuals that turn a spec sheet into something you can feel: strength and efficiency.',
      ar: 'تصميمان رئيسيان يحوّلان المواصفات الفنية إلى إحساس واضح: قوة تتحمّل، وكفاءة عالية.',
    },
    role: { en: 'Concept and key visual design', ar: 'الفكرة وتصميم المرئيات الرئيسية' },
    deliverables: { en: '2 key visuals · 4:5 for social feeds', ar: 'تصميمان رئيسيان · مقاس 4:5 لمنصات التواصل' },
    challenge: {
      en: 'Solar panels are sold on numbers, and most launch posts look alike: a panel on white and a list of specs. The Hi-MO X10 had to stand out in the feed and land two ideas fast — it is built for harsh conditions, and it is highly efficient.',
      ar: 'تُباع الألواح الشمسية بالأرقام، ومعظم منشورات الإطلاق متشابهة: لوح على خلفية بيضاء وقائمة مواصفات. كان على Hi-MO X10 أن يلفت الانتباه بين المنشورات، وأن يوصل فكرتين بسرعة: أنه مصمم للظروف القاسية، وأنه عالي الكفاءة.',
    },
    solution: {
      en: 'One idea per poster. For strength, the panel stands in a desert sandstorm, in warm sand tones under a clear Arabic headline. For efficiency, a darker scene where the headline wraps the panel in large letters. Both share the same type, layout and LONGi brand marks, so they read as one launch.',
      ar: 'فكرة واحدة لكل تصميم. للقوة: اللوح واقف وسط عاصفة رملية في الصحراء، بألوان رملية دافئة وعنوان عربي واضح. للكفاءة: مشهد أغمق يلتف فيه العنوان بحروف كبيرة حول اللوح. ويجمع التصميمين نفس الخط والتوزيع وهوية LONGi، فيظهران كحملة إطلاق واحدة.',
    },
    result: {
      en: 'A two-piece launch set with one look, ready for social feeds.',
      ar: 'مجموعة إطلاق من تصميمين بهوية واحدة، جاهزة للنشر على منصات التواصل.',
    },
    results: [
      { k: { en: 'Reach', ar: 'الوصول' }, v: '' },
      { k: { en: 'Engagement', ar: 'التفاعل' }, v: '' },
    ],
    works: ['longi-x10-conditions', 'longi-x10-efficiency'],
  },
  {
    slug: 'teqani',
    client: 'Teqani',
    year: 2026,
    title: { en: 'Teqani App Launch', ar: 'إطلاق تطبيق Teqani' },
    lede: {
      en: 'A launch kit for a new study app: tease it, launch it, then explain the offers in seconds.',
      ar: 'حزمة إطلاق لتطبيق دراسي جديد: تشويق، ثم إطلاق، ثم شرح العروض في ثوانٍ.',
    },
    role: { en: 'Design, motion and video editing', ar: 'التصميم والموشن والمونتاج' },
    deliverables: { en: '3 key visuals · 1 motion explainer · 1 presenter promo', ar: '3 تصاميم رئيسية · فيديو موشن توضيحي · إعلان بمقدّم' },
    challenge: {
      en: 'Teqani is a study platform for BTEC students. Students scroll fast and hear a lot of noise about their subjects, so the launch had to build interest before release, then explain what they get — clearly and in seconds.',
      ar: 'Teqani منصة دراسية لطلاب BTEC. الطلاب يتصفحون بسرعة ويسمعون كلاماً كثيراً عن موادهم، فكان على الإطلاق أن يصنع فضولاً قبل نزول التطبيق، ثم يشرح ما يحصلون عليه بوضوح وفي ثوانٍ.',
    },
    solution: {
      en: 'Three beats in one visual system — deep blue, the Teqani mark, and the phone at the centre. First a teaser (“Big features, coming soon”), then launch visuals with the app in hand and the store badges. Then a motion explainer that answers the rumours about shared subjects and shows one card covering both secondary years, plus a short presenter promo for the free Grade 10 offer.',
      ar: 'ثلاث مراحل بلغة بصرية واحدة: الأزرق العميق، وشعار Teqani، والجوال في قلب التصميم. أولاً تشويق «مزايا ضخمة قريباً»، ثم تصاميم الإطلاق مع التطبيق بين اليدين وأزرار المتاجر. بعدها فيديو موشن يردّ على الإشاعات حول المواد المشتركة ويعرض بطاقة واحدة تغطي الأول والثاني ثانوي، وإعلان قصير بمقدّم لعرض «العاشر المجاني».',
    },
    result: {
      en: 'A launch kit — 3 key visuals, a motion explainer and a presenter promo — speaking with one voice from teaser to offer.',
      ar: 'حزمة إطلاق — 3 تصاميم رئيسية، وفيديو موشن توضيحي، وإعلان بمقدّم — بصوت واحد من التشويق حتى العرض.',
    },
    results: [
      { k: { en: 'Downloads', ar: 'التحميلات' }, v: '' },
      { k: { en: 'Video views', ar: 'مشاهدات الفيديو' }, v: '' },
    ],
    works: ['teqani-app-launch', 'teqani-coming-soon', 'teqani-in-your-hand', 'teqani-shared-subjects', 'teqani-free-10th'],
  },
];
