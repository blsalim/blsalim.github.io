/**
 * معلومات الموقع — الاسم والنصوص.
 * كل نص إله نسختين: en (إنجليزي) و ar (عربي).
 * الموقع للاستعراض بس (معرض أعمال)، ما فيه أي زر تواصل.
 */
export const site = {
  url: 'https://blsalim.github.io', // ← لما تشتري دومين حطه هون (مثلاً https://bbilal.com)
  name: { en: 'Bilal Abusalim', ar: 'بلال أبو سليم' },
  first: { en: 'Bilal', ar: 'بلال' },
  last: { en: 'Abusalim', ar: 'أبو سليم' },
  title: { en: 'Head of Production & Design', ar: 'مدير قسم الإنتاج والتصميم' },
  location: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' },
  timezone: 'Asia/Amman',

  // المجالات اللي بتتبدّل تحت الاسم
  roles: {
    en: ['Graphic Design', 'Video Production', 'Motion Graphics', 'Marketing'],
    ar: ['تصميم جرافيك', 'إنتاج فيديو', 'موشن جرافيك', 'تسويق'],
  },
  tagline: {
    en: 'Design, video and motion — made with a marketer’s eye. A selection of work for the brands I create with.',
    ar: 'تصميم وفيديو وموشن، بعين مسوّق. هاي مختارات من شغلي مع البراندات اللي بشتغل معها.',
  },
  about: {
    en: 'I lead a production and design department and hold a Professional Diploma in Marketing. My days move between design, video and motion — alongside marketing work with Sweets Corner, and design and marketing with Marei Tea. Making things look right is one half of the job; making them work for the brand is the other.',
    ar: 'بدير قسم إنتاج وتصميم، ومعي دبلوم مهني بالتسويق. شغلي اليومي بين التصميم والفيديو والموشن، وبشتغل بالتسويق مع ركن الحلويات، وبالتصميم والتسويق مع شاي مرعي. إنه الشغل يطلع حلو هاد نص الشغلة، والنص الثاني إنه يخدم البراند فعلاً.',
  },
  // سطور قصيرة تحت النبذة
  facts: [
    { k: { en: 'Role', ar: 'المنصب' }, v: { en: 'Head of Production & Design', ar: 'مدير قسم الإنتاج والتصميم' } },
    { k: { en: 'Education', ar: 'التعليم' }, v: { en: 'Professional Diploma in Marketing', ar: 'دبلوم مهني بالتسويق' } },
    { k: { en: 'Based in', ar: 'مقيم في' }, v: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' } },
  ],
  // أسماء البراندات بالشريط المتحرك (نص واحد، أو {en, ar} إذا الاسم بيختلف)
  clients: [
    { en: 'Sweets Corner', ar: 'ركن الحلويات' }, { en: 'Marei Tea', ar: 'شاي مرعي' },
    'LONGi', 'GoodWe', 'Magic Tech', 'Teqani', 'BTEC JO', 'GVS',
  ],
  tools: ['Premiere Pro', 'After Effects', 'Photoshop', 'Illustrator', 'CapCut', 'Figma'],

  // ترتيب التصنيفات بالموقع (الأول بيطلع فوق)
  categories: [
    { id: 'graphic-design', en: 'Graphic Design', ar: 'تصميم جرافيك' },
    { id: 'video-editing', en: 'Video Editing', ar: 'مونتاج فيديو' },
    { id: 'motion-design', en: 'Motion Design', ar: 'موشن جرافيك' },
  ],

  // مجالات الخبرة
  expertise: [
    { en: 'Production & Design Leadership', ar: 'قيادة الإنتاج والتصميم',
      d: { en: 'Running a production and design department — creative direction, workflow and consistent quality in every output.', ar: 'إدارة قسم إنتاج وتصميم: توجيه فني، تنظيم الشغل، وجودة ثابتة بكل شي بيطلع.' } },
    { en: 'Graphic Design', ar: 'تصميم جرافيك',
      d: { en: 'Campaign key visuals, social content and product launches.', ar: 'تصاميم حملات، محتوى سوشال ميديا، وإطلاق منتجات.' } },
    { en: 'Video Production', ar: 'إنتاج ومونتاج فيديو',
      d: { en: 'Reels, ads and event films — cut with rhythm, sound and colour.', ar: 'ريلز وإعلانات وأفلام فعاليات، بإيقاع وصوت وألوان مضبوطة.' } },
    { en: 'Motion Graphics', ar: 'موشن جرافيك',
      d: { en: 'Explainers, app promos, titles and logo animation.', ar: 'فيديوهات توضيحية، برومو تطبيقات، عناوين وتحريك لوغوهات.' } },
    { en: 'Marketing', ar: 'تسويق',
      d: { en: 'Professional Diploma in Marketing — campaigns and content built around a clear goal.', ar: 'دبلوم مهني بالتسويق، وحملات ومحتوى مبنيين على هدف واضح.' } },
  ],

  // روابط حساباتك للأعمال (اختياري) — أي رابط فاضي ما بيطلع
  profiles: {
    behance: '',
    instagram: '',
    linkedin: '',
    youtube: '',
  },
};
