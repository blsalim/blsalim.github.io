/**
 * ملف الأعمال — هون بتضيف وبترتّب كل أعمالك.
 *
 * طريقة إضافة عمل جديد:
 *   1) حط الملف الأصلي (صورة أو فيديو) بمجلد  raw/  باسم إنجليزي بدون مسافات، مثلاً: nike-reel.mp4
 *   2) شغّل:  npm run media     (بيجهّز نسخ خفيفة وسريعة تلقائياً)
 *   3) زيد سطر هون بنفس الاسم بخانة media (بدون الامتداد).
 *
 * الترتيب: الأعمال بتنعرض بنفس ترتيبها بهالملف، فحط الأقوى فوق.
 * featured: true  ← بيطلع العمل كمان بواجهة الموقع (أول شاشة). الأحلى 3 أو 4 أعمال.
 * category: لازم يكون واحد من التصنيفات المعرّفة بملف site.js (categories).
 */
export const works = [
  // ── Graphic Design ──────────────────────────────
  { media: 'design-01', category: 'graphic-design', client: 'LONGi', year: 2026, featured: true,
    title: { en: 'Hi-MO X10 — Built for Every Condition', ar: 'Hi-MO X10 — تصميم يتحمّل كل الظروف' } },
  { media: 'design-02', category: 'graphic-design', client: 'LONGi', year: 2026,
    title: { en: 'Hi-MO X10 — High Efficiency', ar: 'Hi-MO X10 — كفاءة عالية' } },
  { media: 'design-06', category: 'graphic-design', client: 'Magic Tech', year: 2026,
    title: { en: 'Ceiling Speaker DSP602', ar: 'سماعة سقف DSP602' } },
  { media: 'design-05', category: 'graphic-design', client: 'Magic Tech', year: 2026,
    title: { en: 'GVS — Official Distributor', ar: 'GVS — الوكيل الرسمي' } },
  { media: 'design-03', category: 'graphic-design', client: 'Teqani', year: 2026,
    title: { en: 'Teqani App Launch', ar: 'إطلاق تطبيق تقني' } },
  { media: 'design-04', category: 'graphic-design', client: 'Teqani', year: 2026,
    title: { en: 'Teqani — In Your Hand', ar: 'تقني — بين إيديك' } },
  { media: 'design-07', category: 'graphic-design', client: 'Teqani', year: 2026,
    title: { en: 'Big Features, Coming Soon', ar: 'مزايا ضخمة قريباً' } },
  { media: 'design-08', category: 'graphic-design', client: 'BTEC JO', year: 2026,
    title: { en: 'Last Week to Decide Your Future', ar: 'آخر أسبوع بحدد مستقبلك' } },

  // ── Video Editing ───────────────────────────────
  { media: 'video-editing-03', category: 'video-editing', client: 'Solar Project', year: 2026, featured: true,
    title: { en: '220 kW Rooftop Story', ar: 'قصة مشروع 220 كيلوواط' } },
  { media: 'video-editing-01', category: 'video-editing', client: 'GoodWe', year: 2026, featured: true,
    title: { en: 'GoodWe Event Recap', ar: 'ملخص فعالية GoodWe' } },
  { media: 'video-editing-02', category: 'video-editing', client: 'Event', year: 2026,
    title: { en: 'Workshop Highlights', ar: 'أبرز لحظات الورشة' } },
  { media: 'video-editing-05', category: 'video-editing', client: 'Teqani', year: 2026,
    title: { en: 'Presenter Reel', ar: 'ريل تقديمي' } },
  { media: 'video-editing-04', category: 'video-editing', client: 'Teqani', year: 2026,
    title: { en: 'Short Promo', ar: 'برومو قصير' } },

  // ── Motion Design ───────────────────────────────
  { media: 'motion-design-03', category: 'motion-design', client: 'Teqani', year: 2026, featured: true,
    title: { en: 'AI Study Assistant', ar: 'المساعد الذكي للدراسة' } },
  { media: 'motion-design-01', category: 'motion-design', client: 'BTEC JO', year: 2026,
    title: { en: 'BTEC Cards — Explainer', ar: 'بطاقات BTEC — فيديو توضيحي' } },
  { media: 'motion-design-02', category: 'motion-design', client: 'BTEC JO', year: 2026,
    title: { en: 'Everything in One Place', ar: 'كل إشي بمكان واحد' } },
];
