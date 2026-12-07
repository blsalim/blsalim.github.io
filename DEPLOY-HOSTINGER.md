# نشر الموقع على Hostinger وربط الدومين

الموقع static جاهز، يعني بس ملفات بتنرفع. ما بدّه قاعدة بيانات ولا PHP ولا Node على السيرفر.

## قبل ما تبلّش
- لازم يكون عندك خطة استضافة على Hostinger (Web Hosting أو Premium أو Business). **الدومين لحاله ما بيكفي** لأنه بدّه مكان تنحط فيه الملفات.
- إذا اسم الدومين غير `bilalabusalim.com`، غيّره بثلاث أماكن: `src/content/site.js` (السطر `url`)، و`public/robots.txt`، و`public/sitemap.xml`. بعدين شغّل `npm run build`.

## 1) ربط الدومين بالاستضافة
- **إذا اشتريت الدومين والاستضافة من Hostinger نفسه:** من hPanel اختار Websites ← Add website ← Custom/Empty website، واختار الدومين. هيك بينربط لحاله وما في داعي تعدّل DNS.
- **إذا الدومين من شركة ثانية:** غيّر الـ Nameservers عند الشركة لـ:
  - `ns1.dns-parking.com`
  - `ns2.dns-parking.com`

  الربط بياخد من ساعة لـ 24 ساعة.

## 2) رفع الملفات
1. شغّل `npm run build`، فبيطلع مجلد `dist/`.
2. من hPanel افتح Websites ← Manage ← **File Manager** وادخل على مجلد `public_html`.
3. امسح ملف `default.php` إذا موجود.
4. ارفع **محتوى** مجلد `dist/` كله (مش المجلد نفسه): `index.html` و`ar/` و`assets/` و`media/` و`fonts/` و`.htaccess`...
   - الأسهل: اضغط محتوى `dist` كملف zip، ارفعه، وبعدين اعمله Extract جوّا `public_html`.
   - ملف `.htaccess` مخفي. فعّل "Show hidden files" وتأكد إنه انرفع.

## 3) شهادة الأمان SSL (HTTPS)
- من hPanel ← Security ← SSL، فعّل الشهادة المجانية للدومين.
- ملف `.htaccess` بيحوّل كل الزوار تلقائياً لـ `https` وللدومين بدون `www`.

## 4) فحص بعد النشر
- افتح الموقع على الجوال والكمبيوتر وجرّب: الفيديوهات، زر العربي/English، والتواصل.
- افحص السرعة على https://pagespeed.web.dev
- (اختياري) سجّل الموقع بـ Google Search Console وارفع `sitemap.xml`.

## تحديث الموقع لاحقاً
ضيف الأعمال (شوف `README.md`)، شغّل `npm run build`، وارفع محتوى `dist/` من جديد فوق القديم.
بالتحديثات ارفع الملفات اللي تغيّرت بس: `index.html` و`ar/` و`assets/`، ومجلدات الأعمال الجديدة داخل `media/`.
