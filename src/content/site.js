/**
 * معلومات الموقع — الاسم والنصوص والتواصل.
 * كل نص إله نسختين: en (إنجليزي) و ar (عربي).
 * أي رابط تواصل بتتركه فاضي ''  ما بيطلع بالموقع.
 */
export const site = {
  url: 'https://blsalim.github.io', // ← لما تشتري دومين حطه هون (مثلاً https://bbilal.com)
  name: { en: 'Bilal Abusalim', ar: 'بلال أبو سليم' },
  first: { en: 'Bilal', ar: 'بلال' },
  last: { en: 'Abusalim', ar: 'أبو سليم' },
  location: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' },
  timezone: 'Asia/Amman',
  available: true, // بيطلع "متاح لمشاريع جديدة" بالواجهة

  roles: {
    en: ['Graphic Designer', 'Video Editor', 'Motion Designer'],
    ar: ['مصمم جرافيك', 'مونتير فيديو', 'موشن ديزاينر'],
  },
  tagline: {
    en: 'I craft scroll-stopping visuals, edits and motion for brands that want to be seen.',
    ar: 'بصمّم وبعمل مونتاج وموشن بيوقّف السكرول، لبراندات بدها تنشاف.',
  },
  about: {
    en: 'I’m a designer and video editor who turns ideas into visuals people actually stop for. From campaign key visuals to fast-paced reels and motion graphics, I care about rhythm, detail and results — work that looks bold and performs on every screen.',
    ar: 'أنا مصمم ومونتير بحوّل الأفكار لمحتوى بصري بيوقّف الناس فعلاً. من تصاميم الحملات للريلز السريعة والموشن جرافيك، بهتم بالإيقاع والتفاصيل والنتيجة — شغل جريء وبيشتغل صح على كل شاشة.',
  },
  // أسماء العملاء بالشريط المتحرك
  clients: ['LONGi', 'GoodWe', 'Magic Tech', 'Teqani', 'BTEC JO', 'GVS'],
  tools: ['Premiere Pro', 'After Effects', 'Photoshop', 'Illustrator', 'CapCut', 'Figma'],

  // ترتيب التصنيفات بالموقع (الأول بيطلع فوق)
  categories: [
    { id: 'graphic-design', en: 'Graphic Design', ar: 'تصميم جرافيك' },
    { id: 'video-editing', en: 'Video Editing', ar: 'مونتاج فيديو' },
    { id: 'motion-design', en: 'Motion Design', ar: 'موشن جرافيك' },
  ],

  services: [
    { en: 'Video Editing', ar: 'مونتاج فيديو',
      d: { en: 'Reels, ads, events and stories — cut with rhythm, sound design and color.', ar: 'ريلز وإعلانات وفعاليات — مونتاج بإيقاع وصوت وألوان مضبوطة.' } },
    { en: 'Motion Graphics', ar: 'موشن جرافيك',
      d: { en: 'Animated explainers, app promos, titles and logo animations.', ar: 'فيديوهات توضيحية، برومو تطبيقات، عناوين وتحريك لوغوهات.' } },
    { en: 'Graphic Design', ar: 'تصميم جرافيك',
      d: { en: 'Key visuals, social media campaigns and product launches.', ar: 'تصاميم حملات وسوشال ميديا وإطلاق منتجات.' } },
    { en: 'Content Direction', ar: 'إدارة المحتوى البصري',
      d: { en: 'Visual concepts that keep your brand consistent across every platform.', ar: 'أفكار بصرية بتخلي هوية البراند ثابتة على كل المنصات.' } },
  ],

  // ← عبّي معلومات التواصل الحقيقية
  contact: {
    email: 'hello@bilalabusalim.com',
    whatsapp: '', // رقم دولي بدون + أو مسافات، مثال: 9627XXXXXXXX
    instagram: '', // رابط كامل
    behance: '',
    linkedin: '',
    youtube: '',
  },
};
