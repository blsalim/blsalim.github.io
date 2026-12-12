/**
 * معلومات الموقع — الاسم والنصوص.
 * كل نص إله نسختين: en (إنجليزي) و ar (عربي).
 * الموقع للاستعراض بس (معرض أعمال)، ما فيه أي زر تواصل.
 */

// ← اسم الشاي بمكان واحد: غيّره هون بس، وبيتغيّر بالشريط وبالنبذة (التهجئة الإنجليزية لسا مش مؤكدة)
const TEA = { en: 'Marai Tea', ar: 'شاي مرعي' };
const SWEETS = { en: 'Sweets Corner', ar: 'ركن الحلويات' };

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
    en: 'Design, video and motion — made with a marketer’s eye. Selected projects for the brands I work with.',
    ar: 'تصميم وفيديو وموشن، بعين مسوّق. مختارات من أعمالي لعلامات تجارية أتعاون معها.',
  },
  about: {
    en: `I lead a production and design department and hold a Professional Diploma in Marketing. My days move between design, video and motion — alongside marketing work with ${SWEETS.en}, and design and marketing with ${TEA.en}. Making things look right is one half of the job; making them work for the brand is the other.`,
    ar: `أدير قسم الإنتاج والتصميم، وأحمل دبلوماً مهنياً في التسويق. يتوزع عملي اليومي بين التصميم والفيديو والموشن، إلى جانب التسويق مع ${SWEETS.ar}، والتصميم والتسويق مع ${TEA.ar}. أن يبدو العمل جميلاً هو نصف المهمة؛ ونصفها الآخر أن يخدم العلامة التجارية فعلاً.`,
  },
  // سطور قصيرة تحت النبذة
  facts: [
    { k: { en: 'Role', ar: 'المنصب' }, v: { en: 'Head of Production & Design', ar: 'مدير قسم الإنتاج والتصميم' } },
    { k: { en: 'Education', ar: 'التعليم' }, v: { en: 'Professional Diploma in Marketing', ar: 'دبلوم مهني في التسويق' } },
    { k: { en: 'Based in', ar: 'مقيم في' }, v: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' } },
  ],
  // أسماء البراندات بالشريط المتحرك (نص واحد، أو {en, ar} إذا الاسم بيختلف)
  clients: [
    SWEETS, TEA,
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
      d: { en: 'Running a production and design department — creative direction, workflow and consistent quality in every output.', ar: 'إدارة قسم الإنتاج والتصميم: توجيه فني، وتنظيم لسير العمل، وجودة ثابتة في كل ما يخرج منه.' } },
    { en: 'Graphic Design', ar: 'تصميم جرافيك',
      d: { en: 'Campaign key visuals, social content and product launches.', ar: 'تصاميم الحملات، ومحتوى التواصل الاجتماعي، وإطلاق المنتجات.' } },
    { en: 'Video Production', ar: 'إنتاج ومونتاج فيديو',
      d: { en: 'Reels, ads and event films — cut with rhythm, sound and color.', ar: 'ريلز وإعلانات وأفلام فعاليات، بإيقاع وصوت وألوان مدروسة.' } },
    { en: 'Motion Graphics', ar: 'موشن جرافيك',
      d: { en: 'Explainers, app promos, titles and logo animation.', ar: 'فيديوهات توضيحية، وإعلانات تطبيقات، وعناوين متحركة، وتحريك الشعارات.' } },
    { en: 'Marketing', ar: 'تسويق',
      d: { en: 'Professional Diploma in Marketing — campaigns and content built around a clear goal.', ar: 'دبلوم مهني في التسويق، وحملات ومحتوى مبنيّة على هدف واضح.' } },
  ],

  // روابط حساباتك للأعمال (اختياري) — أي رابط فاضي ما بيطلع
  profiles: {
    behance: '',
    instagram: '',
    linkedin: '',
    youtube: '',
  },
};
