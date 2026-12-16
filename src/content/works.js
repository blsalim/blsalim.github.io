/**
 * ملف الأعمال — هون بتضيف وبترتّب كل أعمالك.
 *
 * طريقة إضافة عمل جديد:
 *   1) حط الملف الأصلي (صورة أو فيديو) بمجلد  raw/  باسم إنجليزي بدون مسافات، مثلاً: nike-reel.mp4
 *   2) شغّل:  npm run media     (بيجهّز نسخ خفيفة وسريعة تلقائياً)
 *   3) زيد سطر هون بنفس الاسم بخانة media (بدون الامتداد).
 *
 * الترتيب: الأعمال بتنعرض بنفس ترتيبها بهالملف، فحط الأقوى فوق.
 * featured: 1..4  ← بيطلع العمل كمان بواجهة الموقع (أول شاشة)، والرقم هو ترتيبه هناك وبالعرض الكامل.
 * client: نص واحد، أو { en, ar } إذا بدك اسم مختلف بالعربي.
 * category: لازم يكون واحد من التصنيفات المعرّفة بملف site.js (categories).
 */
export const works = [
  // ── Graphic Design ──────────────────────────────
  { media: 'longi-x10-conditions', category: 'graphic-design', client: 'LONGi', year: 2026, featured: 1,
    title: { en: 'Hi-MO X10 — Built for Every Condition', ar: 'Hi-MO X10 — تصميم يتحمّل كل الظروف' } },
  { media: 'longi-x10-efficiency', category: 'graphic-design', client: 'LONGi', year: 2026,
    title: { en: 'Hi-MO X10 — High Efficiency', ar: 'Hi-MO X10 — كفاءة عالية' } },
  { media: 'technomedia-break-the-ad', category: 'graphic-design', client: 'Techno Media', year: 2026, featured: 3,
    title: { en: 'Ads That Break the Pattern', ar: 'إعلان يكسر المعتاد' } },
  { media: 'teqani-app-launch', category: 'graphic-design', client: 'Teqani', year: 2026,
    title: { en: 'Teqani App Launch', ar: 'إطلاق تطبيق Teqani' } },
  { media: 'magictech-dsppa-amplifier', category: 'graphic-design', client: 'Magic Tech', year: 2026,
    title: { en: 'DSPPA Amplifier — Every Note Amplified', ar: 'مضخّم DSPPA — كل نغمة بدقة' } },
  { media: 'technomedia-digital-presence', category: 'graphic-design', client: 'Techno Media', year: 2026,
    title: { en: 'Leading Digital Presence', ar: 'نقود الحضور الرقمي' } },
  { media: 'teqani-in-your-hand', category: 'graphic-design', client: 'Teqani', year: 2026,
    title: { en: 'Teqani — In Your Hand', ar: 'Teqani — بين يديك' } },
  { media: 'technomedia-uj-graduation', category: 'graphic-design', client: 'Techno Media', year: 2026,
    title: { en: 'University of Jordan Graduation — Coverage Post', ar: 'تغطية حفل تخريج الجامعة الأردنية' } },
  { media: 'magictech-gvs', category: 'graphic-design', client: 'Magic Tech', year: 2026,
    title: { en: 'GVS — Official Distributor', ar: 'GVS — الوكيل الرسمي' } },
  { media: 'teqani-coming-soon', category: 'graphic-design', client: 'Teqani', year: 2026,
    title: { en: 'Big Features, Coming Soon', ar: 'مزايا ضخمة قريباً' } },
  { media: 'magictech-dsp602', category: 'graphic-design', client: 'Magic Tech', year: 2026,
    title: { en: 'Ceiling Speaker DSP602', ar: 'سماعة سقف DSP602' } },

  // ── Video Editing ───────────────────────────────
  { media: 'uj-graduation-film', category: 'video-editing', client: 'Techno Media', year: 2026, featured: 2,
    title: { en: 'University of Jordan Graduation — Event Film', ar: 'حفل تخريج الجامعة الأردنية — فيلم الفعالية' } },
  { media: 'longi-solis-event', category: 'video-editing', client: 'LONGi × Solis Depot', year: 2026, featured: 4,
    title: { en: 'LONGi × Solis Depot — Event Recap', ar: 'فعالية LONGi وSolis Depot' } },
  { media: 'magictech-opening', category: 'video-editing', client: 'Magic Tech', year: 2026,
    title: { en: 'Showroom Opening — Event Recap', ar: 'افتتاح معرض Magic Tech' } },
  { media: 'magictech-showroom-tour', category: 'video-editing', client: 'Magic Tech', year: 2026,
    title: { en: 'Showroom Tour — Opening Invitation', ar: 'جولة في المعرض — دعوة الافتتاح' } },
  { media: 'teqani-free-10th', category: 'video-editing', client: 'Teqani', year: 2026,
    title: { en: 'Free Grade 10 — Promo', ar: 'العاشر المجاني — إعلان' } },

  // ── Motion Design ───────────────────────────────
  { media: 'magictech-online-store', category: 'motion-design', client: 'Magic Tech', year: 2026,
    title: { en: 'Online Store Launch', ar: 'إطلاق المتجر الإلكتروني' } },
  { media: 'teqani-shared-subjects', category: 'motion-design', client: 'Teqani', year: 2026,
    title: { en: 'Shared Subjects Card — Explainer', ar: 'بطاقة المواد المشتركة — فيديو توضيحي' } },
];
