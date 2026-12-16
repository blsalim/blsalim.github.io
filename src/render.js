// Build-time renderer: turns src/content/* into static HTML (one page per language).
import fs from 'node:fs';
import { site } from './content/site.js';
import { works } from './content/works.js';
import { cases } from './content/cases.js';

// PREVIEW=1 builds a light copy (WebP only, 720p video) for online previews
const PREVIEW = !!process.env.PREVIEW;
const mediaDb = JSON.parse(fs.readFileSync(new URL('./content/media.json', import.meta.url), 'utf8'));

const UI = {
  en: {
    work: 'Work', expertise: 'Expertise', about: 'About',
    viewWork: 'View work', scroll: 'Scroll', selected: 'Selected Work', all: 'All',
    trusted: 'Brands I work with', areas: 'What I lead', aboutMe: 'About', toolkit: 'Toolkit',
    instagram: 'Instagram', behance: 'Behance', linkedin: 'LinkedIn', youtube: 'YouTube',
    outroEyebrow: 'That’s a wrap', outro: ['Thanks for', 'watching.'], replay: 'Replay the showcase', top: 'Back to top', pdf: 'Portfolio PDF', cases: 'Case studies', caseStudy: 'Case study', readCase: 'Read the case', challenge: 'The challenge', solution: 'The solution', result: 'The result', client: 'Client', year: 'Year', role: 'My role', deliverables: 'Deliverables', results: 'Results', allWork: 'All work', nextCase: 'Next case', ogDesc: 'Selected work in graphic design, video and motion — for LONGi, Magic Tech, Teqani and more.',
    local: 'Amman', rights: 'All rights reserved.', menu: 'Menu', close: 'Close',
    play: 'Play', view: 'View', prev: 'Previous', next: 'Next', langLabel: 'العربية', langCode: 'AR',
    swipe: 'Swipe', swipeUp: 'Swipe up for the next work', feed: 'Showcase', sound: 'Tap for sound', gest: 'Swipe ← → to browse · drag down to close',
    metaDesc: (n) => `${n} — Head of Production & Design. Selected work in graphic design, video production and motion graphics.`,
  },
  ar: {
    work: 'الأعمال', expertise: 'الخبرات', about: 'عنّي',
    viewWork: 'تصفّح الأعمال', scroll: 'للأسفل', selected: 'أعمال مختارة', all: 'الكل',
    trusted: 'علامات تجارية أعمل معها', areas: 'مجالات أقودها', aboutMe: 'عنّي', toolkit: 'الأدوات',
    instagram: 'إنستغرام', behance: 'بيهانس', linkedin: 'لينكدإن', youtube: 'يوتيوب',
    outroEyebrow: 'نهاية العرض', outro: ['شكراً', 'على المشاهدة.'], replay: 'إعادة العرض', top: 'للأعلى', pdf: 'ملف الأعمال PDF', cases: 'دراسات حالة', caseStudy: 'دراسة حالة', readCase: 'اقرأ الدراسة', challenge: 'التحدي', solution: 'الحل', result: 'النتيجة', client: 'العميل', year: 'السنة', role: 'دوري', deliverables: 'المخرجات', results: 'النتائج', allWork: 'كل الأعمال', nextCase: 'الدراسة التالية', ogDesc: 'أعمال مختارة في التصميم والفيديو والموشن — لـ LONGi وMagic Tech وTeqani وغيرها.',
    local: 'عمّان', rights: 'جميع الحقوق محفوظة.', menu: 'القائمة', close: 'إغلاق',
    play: 'تشغيل', view: 'عرض', prev: 'السابق', next: 'التالي', langLabel: 'English', langCode: 'EN',
    swipe: 'اسحب', swipeUp: 'اسحب للأعلى للعمل التالي', feed: 'عرض كامل', sound: 'اضغط لتشغيل الصوت', gest: 'اسحب يميناً ويساراً للتنقل · للأسفل للإغلاق',
    metaDesc: (n) => `${n} — مدير قسم الإنتاج والتصميم. أعمال مختارة في التصميم الجرافيكي وإنتاج الفيديو والموشن جرافيك.`,
  },
};

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pad = (n) => String(n).padStart(2, '0');
const fmtDur = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;
const arrow = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const playIco = '<svg class="ico ico--play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg>';

function picture(m, base, widths, { sizes, alt, eager, prefix = 'poster-' }) {
  const set = (ext) => widths.map((w) => `${base}/${prefix}${w}.${ext} ${w}w`).join(', ');
  const mid = widths.find((w) => w >= 960) || widths.at(-1);
  return `<picture>${PREVIEW ? '' : `<source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">`}<source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="${base}/${prefix}${mid}.webp" width="${m.w}" height="${m.h}" alt="${alt === null ? '' : esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
}

function card(w, i, lang, P, { sizes, group, eager = false, cls = '' }) {
  const m = mediaDb[w.media];
  if (!m) return `<!-- missing media: ${w.media} (run npm run media) -->`;
  const t = UI[lang];
  const base = `${P}media/${w.media}`;
  const title = w.title[lang] || w.title.en;
  const client = typeof w.client === 'object' ? w.client[lang] || w.client.en : w.client || '';
  const cat = site.categories.find((c) => c.id === w.category);
  const ratio = `${m.w}/${m.h}`;
  const orient = m.w > m.h * 1.1 ? 'land' : m.h > m.w * 1.4 ? 'tall' : 'port';
  const common = `class="card card--${m.kind} card--${orient} ${cls}" style="--ar:${ratio};--c:${m.color}" data-group="${group}" data-title="${esc(title)}" data-client="${esc(client)}" data-cat="${esc(cat?.[lang] || '')}" data-desc="${esc(w.desc?.[lang] || '')}" data-w="${m.w}" data-h="${m.h}"`;
  const meta = `<span class="card__meta"><span class="card__idx">${pad(i + 1)}</span><span class="card__txt"><span class="card__title">${esc(title)}</span><span class="card__sub">${esc(client)}${w.year ? ` · ${w.year}` : ''}</span></span></span>`;
  if (m.kind === 'video') {
    const pic = picture(m, base, m.poster, { sizes, alt: null, eager });
    return `<button type="button" ${common} data-kind="video" data-preview="${base}/preview.mp4" data-sd="${base}/720.mp4"${m.hd && !PREVIEW ? ` data-hd="${base}/1080.mp4"` : ''} data-poster="${base}/poster-${m.poster.at(-1)}.webp" data-cursor="${t.play}" aria-label="${t.play}: ${esc(title)}"><span class="card__media">${pic}</span><span class="card__badge">${playIco}${orient === 'land' ? '16:9' : orient === 'tall' ? '9:16' : '4:5'} · ${fmtDur(m.duration)}</span>${meta}</button>`;
  }
  const pic = picture(m, base, m.widths, { sizes, alt: null, eager, prefix: '' });
  const big = m.widths.filter((x) => x >= 960);
  return `<button type="button" ${common} data-kind="image" data-full="${(big.length ? big : m.widths).map((x) => `${base}/${x}.webp ${x}w`).join(', ')}" data-cursor="${t.view}" aria-label="${t.view}: ${esc(title)}"><span class="card__media">${pic}</span>${meta}</button>`;
}

function marquee(items, lang) {
  const row = items.map((c) => `<span>${esc(typeof c === 'string' ? c : c[lang] || c.en)}</span><i aria-hidden="true">✦</i>`).join('');
  return `<div class="marquee" aria-hidden="true"><div class="marquee__track">${row}${row}</div></div>`;
}

export function renderHead(lang, P) {
  const t = UI[lang];
  const name = site.name[lang];
  const desc = t.metaDesc(name);
  const og = `${site.url}/og-${lang}.jpg`;
  const url = lang === 'ar' ? `${site.url}/ar/` : `${site.url}/`;
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: site.name.en, alternateName: site.name.ar, url: site.url, jobTitle: site.title.en, knowsAbout: ['Graphic Design', 'Video Production', 'Motion Graphics', 'Marketing'], address: { '@type': 'PostalAddress', addressLocality: 'Amman', addressCountry: 'JO' }, sameAs: Object.values(site.profiles).filter(Boolean) };
  const toAr = lang === 'en' ? `<script>try{if(!localStorage.lang&&/^ar(-|$)/i.test(navigator.language||''))document.documentElement.classList.add('ar-hint')}catch(e){}</script>
    ` : '';
  return `${toAr}<title>${esc(name)} — ${esc(site.title[lang])}</title>
    <meta name="description" content="${esc(desc)}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="en" href="${site.url}/"><link rel="alternate" hreflang="ar" href="${site.url}/ar/"><link rel="alternate" hreflang="x-default" href="${site.url}/">
    <meta property="og:type" content="website"><meta property="og:site_name" content="${esc(name)}"><meta property="og:title" content="${esc(name)} — ${esc(site.title[lang])}"><meta property="og:description" content="${esc(t.ogDesc)}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${esc(name)} — ${esc(site.title[lang])}"><meta property="og:locale:alternate" content="${lang === 'ar' ? 'en_US' : 'ar_JO'}"><meta name="twitter:title" content="${esc(name)} — ${esc(site.title[lang])}"><meta name="twitter:description" content="${esc(t.ogDesc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="${lang === 'ar' ? 'ar_JO' : 'en_US'}"><meta name="twitter:image" content="${og}">
    <link rel="apple-touch-icon" href="${P}apple-touch-icon.png"><link rel="manifest" href="${P}manifest.webmanifest"><meta name="apple-mobile-web-app-title" content="${esc(site.first[lang])}"><meta name="twitter:card" content="summary_large_image">
    <link rel="preload" href="${P}fonts/readex-${lang === 'ar' ? 'arabic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
    <script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

export function renderBody(lang, P) {
  const t = UI[lang];
  const pdfFile = `Bilal-Abusalim-Portfolio-${lang.toUpperCase()}.pdf`;
  const pdfPath = new URL(`../public/${pdfFile}`, import.meta.url);
  const pdf = fs.existsSync(pdfPath) ? { href: `${P}${pdfFile}`, size: `${(fs.statSync(pdfPath).size / 1048576).toFixed(1)} MB` } : null;
  const other = lang === 'en' ? 'ar' : 'en';
  const otherHref = lang === 'en' ? `${P}ar/` : `${P}`;
  const featured = works.filter((w) => w.featured && mediaDb[w.media]).sort((a, b) => (+a.featured || 9) - (+b.featured || 9)).slice(0, 4);
  const links = Object.entries(site.profiles).filter(([, h]) => h);
  const nav = [['work', '#work'], ['expertise', '#expertise'], ['about', '#about']];

  const cats = site.categories.map((cat, ci) => {
    const list = works.filter((w) => w.category === cat.id && mediaDb[w.media]);
    if (!list.length) return '';
    const sizes = '(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw';
    const allVideo = list.every((w) => mediaDb[w.media].kind === 'video');
    return `<section class="cat${allVideo ? ' cat--video' : ''}" data-cat="${cat.id}" aria-labelledby="cat-${cat.id}">
      <header class="cat__head reveal"><span class="cat__num">${pad(ci + 1)}</span><h3 id="cat-${cat.id}">${esc(cat[lang])}</h3><span class="cat__count">${pad(list.length)}</span>${allVideo ? `<span class="cat__hint" aria-hidden="true">${t.swipe} <i>${lang === 'ar' ? '←' : '→'}</i></span>` : ''}</header>
      <div class="grid">${list.map((w, i) => card(w, i, lang, P, { sizes, group: cat.id })).join('')}</div>
    </section>`;
  }).join('');
  const counts = site.categories.map((cat) => [cat, works.filter((w) => w.category === cat.id && mediaDb[w.media]).length]).filter(([, n]) => n);
  const total = counts.reduce((a, [, n]) => a + n, 0);
  const words = (s) => s.split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(' ');

  return `
<a class="skip" href="#work">${t.work}</a>
<div class="loader" aria-hidden="true"><div class="loader__name">${esc(site.name[lang])}</div><div class="loader__bar"><i></i></div></div>
<div class="progress" aria-hidden="true"></div>
<div class="cursor" aria-hidden="true"><span class="cursor__label"></span></div>

<header class="nav">
  <a class="nav__logo" href="#top" aria-label="${esc(site.name[lang])}"><span class="nav__mark">${esc(site.first[lang][0])}</span><span class="nav__name">${esc(site.name[lang])}</span></a>
  <nav class="nav__links" aria-label="Main">${nav.map(([k, h]) => `<a href="${h}">${t[k]}</a>`).join('')}</nav>
  <div class="nav__end">
    <a class="nav__lang" href="${otherHref}" hreflang="${other}" lang="${other}" data-lang="${other}" aria-label="${t.langLabel}">${t.langCode}</a>
    <button type="button" class="btn btn--sm magnetic nav__reels" data-feed>${playIco}${t.feed}</button>
    <button class="nav__burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="${t.menu}"><span></span><span></span></button>
  </div>
</header>
<div class="menu" id="menu" hidden>
  <nav>${nav.map(([k, h], i) => `<a href="${h}" style="--i:${i}"><small>${pad(i + 1)}</small>${t[k]}</a>`).join('')}</nav>
  <div class="menu__foot">${pdf ? `<a href="${pdf.href}" download>${t.pdf} ↓</a>` : ''}${links.map(([k, h]) => `<a href="${h}" target="_blank" rel="noopener">${t[k]}</a>`).join('')}<a href="${otherHref}" lang="${other}" data-lang="${other}">${t.langLabel}</a></div>
</div>

<main id="top">
  <section class="hero">
    <div class="hero__meta">
      <span class="pill"><i class="dot dot--still"></i>${esc(site.title[lang])}</span>
      <span class="hero__loc">${esc(site.location[lang])}</span>${lang === 'en' ? '<a class="arhint" href="ar/" lang="ar" hreflang="ar" data-lang="ar">الموقع متوفر بالعربية ←</a>' : ''}
    </div>
    <h1 class="hero__title">
      <span class="line"><span>${esc(site.first[lang])}</span></span>
      <span class="line line--2"><span>${esc(site.last[lang])}</span></span><span class="sr"> — ${esc(site.title[lang])}</span>
    </h1>
    <div class="hero__reels" aria-label="${t.selected}">${featured.map((w, i) => card(w, i, lang, P, { sizes: '(max-width: 640px) 40vw, 18vw', group: 'hero', eager: i < 2, cls: 'reel' })).join('')}</div>
    <div class="hero__bottom">
      <p class="hero__roles" aria-hidden="true"><span class="roles">${site.roles[lang].map((r, i) => `<span class="role${i === 0 ? ' is-on' : ''}">${esc(r)}</span>`).join('')}</span></p>
      <p class="hero__tag">${esc(site.tagline[lang])}</p>
      <div class="hero__cta"><a class="btn btn--accent magnetic" href="#work">${t.viewWork}${arrow}</a><button type="button" class="btn btn--ghost magnetic" data-feed>${playIco}${t.feed}</button></div>
    </div>
    <a class="hero__scroll" href="#work" aria-label="${t.scroll}"><span>${t.scroll}</span><i></i></a>
  </section>

  <section class="clients" aria-label="${t.trusted}">
    <p class="eyebrow">${t.trusted}</p>
    ${marquee(site.clients, lang)}
  </section>

  <section class="work" id="work">
    <header class="sec-head">
      <h2 class="sec-title reveal">${t.selected}<sup>${pad(total)}</sup></h2>
      <div class="chips" role="tablist" aria-label="${t.work}">
        <button class="chip is-on" role="tab" aria-selected="true" data-filter="all">${t.all}<sup>${pad(total)}</sup></button>
        ${counts.map(([cat, n]) => `<button class="chip" role="tab" aria-selected="false" data-filter="${cat.id}">${esc(cat[lang])}<sup>${pad(n)}</sup></button>`).join('')}
      </div>
    </header>
    ${cats}
    ${caseLinks(lang, P)}
  </section>

  <section class="services" id="expertise">
    <header class="sec-head"><h2 class="sec-title reveal">${t.areas}</h2></header>
    <ol class="svc">${site.expertise.map((s, i) => `<li class="svc__row reveal"><span class="svc__num">${pad(i + 1)}</span><h3>${esc(s[lang])}</h3><p>${esc(s.d[lang])}</p></li>`).join('')}</ol>
  </section>

  <section class="about" id="about">
    <p class="eyebrow">${t.aboutMe}</p>
    <p class="about__text">${words(site.about[lang])}</p>
    <dl class="about__facts">${site.facts.map((f) => `<div><dt>${esc(f.k[lang])}</dt><dd>${esc(f.v[lang])}</dd></div>`).join('')}</dl>
    <div class="about__tools"><p class="eyebrow">${t.toolkit}</p><ul>${site.tools.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  </section>

  <section class="outro" id="outro">
    <p class="eyebrow">${t.outroEyebrow}</p>
    <p class="outro__big"><span class="line"><span>${t.outro[0]}</span></span><span class="line"><span>${t.outro[1]}</span></span></p>
    <div class="outro__links"><button type="button" class="btn btn--ghost magnetic" data-feed>${playIco}${t.replay}</button>${pdf ? `<a class="outro__pdf" href="${pdf.href}" download>${t.pdf} <small>${pdf.size}</small> ↓</a>` : ''}${links.map(([k, h]) => `<a class="btn btn--ghost magnetic" href="${h}" target="_blank" rel="noopener">${t[k]}${arrow}</a>`).join('')}</div>
  </section>
</main>

<footer class="foot">
  <span>© <span class="year">${new Date().getFullYear()}</span> ${esc(site.name[lang])}. ${t.rights}</span>
  <span>${esc(site.location[lang])}</span>
  <a href="#top">${t.top} ↑</a>
</footer>

<dialog class="lb" aria-label="${t.view}">
  <div class="lb__stage"></div><p class="lb__hint" aria-hidden="true">${t.gest}</p>
  <div class="lb__bar"><div class="lb__info"><p class="lb__title"></p><p class="lb__sub"></p><p class="lb__desc"></p></div><span class="lb__count"></span>
    <div class="lb__nav"><button type="button" class="lb__btn" data-dir="-1" aria-label="${t.prev}">←</button><button type="button" class="lb__btn" data-dir="1" aria-label="${t.next}">→</button><button type="button" class="lb__btn lb__close" aria-label="${t.close}">✕</button></div>
  </div>
</dialog>
<dialog class="feed" aria-label="${t.feed}">
  <div class="feed__list"></div>
  <button type="button" class="feed__close lb__btn" aria-label="${t.close}">✕</button>
  <button type="button" class="feed__sound" aria-pressed="false" aria-label="${t.sound}"><span class="on">${t.sound}</span></button>
  <p class="feed__hint" aria-hidden="true">${t.swipeUp}</p>
  <span class="feed__count" aria-live="polite"></span>
</dialog>
<div class="dock"><button type="button" class="btn btn--ghost" data-feed>${playIco}${t.feed}</button></div>`;
}

/* ---------- case studies ---------- */
const workBy = (id) => works.find((w) => w.media === id);
const caseHref = (lang, P, slug) => `${P}${lang === 'ar' ? 'ar/' : ''}work/${slug}/`;

function caseLinks(lang, P) {
  const t = UI[lang];
  const list = cases.filter((c) => mediaDb[c.works[0]]);
  if (!list.length) return '';
  return `<div class="cases" id="cases"><p class="eyebrow">${t.cases}</p><div class="cases__grid">${list.map((c) => {
    const m = mediaDb[c.works[0]];
    const base = `${P}media/${c.works[0]}`;
    const pic = m.kind === 'video' ? picture(m, base, m.poster, { sizes: '120px', alt: null }) : picture(m, base, m.widths, { sizes: '120px', alt: null, prefix: '' });
    return `<a class="case-link" href="work/${c.slug}/"><span class="case-link__pic">${pic}</span><span class="case-link__txt"><small>${t.caseStudy} · ${esc(c.client)}</small><b>${esc(c.title[lang])}</b><span>${esc(c.lede[lang])}</span><em>${t.readCase} ${lang === 'ar' ? '←' : '→'}</em></span></a>`;
  }).join('')}</div></div>`;
}

function caseMedia(id, lang, P, big) {
  const m = mediaDb[id];
  const w = workBy(id);
  if (!m || !w) return '';
  const base = `${P}media/${id}`;
  const title = w.title[lang] || w.title.en;
  const style = `style="--c:${m.color}"`;
  const media = m.kind === 'video'
    ? `<video controls playsinline preload="none" width="${m.w}" height="${m.h}" poster="${base}/poster-${m.poster.at(-1)}.webp" src="${base}/720.mp4" aria-label="${esc(title)}"></video>`
    : picture(m, base, m.widths, { sizes: big ? '(max-width: 860px) 100vw, 720px' : '(max-width: 860px) 50vw, 33vw', alt: title, eager: big, prefix: '' });
  return `<figure class="case__fig${m.kind === 'video' ? ' is-video' : ''}" ${style}>${media}<figcaption>${esc(title)}${m.kind === 'video' ? ` · ${fmtDur(m.duration)}` : ''}</figcaption></figure>`;
}

export function renderCaseHead(lang, P, slug) {
  const c = cases.find((x) => x.slug === slug);
  const t = UI[lang];
  const name = site.name[lang];
  const url = `${site.url}/${lang === 'ar' ? 'ar/' : ''}work/${slug}/`;
  const og = `${site.url}/og-${lang}.jpg`;
  const title = `${c.title[lang]} — ${t.caseStudy} · ${name}`;
  return `<title>${esc(title)}</title>
    <meta name="description" content="${esc(c.lede[lang])}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="en" href="${site.url}/work/${slug}/"><link rel="alternate" hreflang="ar" href="${site.url}/ar/work/${slug}/">
    <meta property="og:type" content="article"><meta property="og:site_name" content="${esc(name)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(c.lede[lang])}"><meta property="og:url" content="${url}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="${lang === 'ar' ? 'ar_JO' : 'en_US'}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${og}">
    <link rel="apple-touch-icon" href="${P}apple-touch-icon.png"><link rel="manifest" href="${P}manifest.webmanifest">
    <link rel="preload" href="${P}fonts/readex-${lang === 'ar' ? 'arabic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>`;
}

export function renderCaseBody(lang, P, slug) {
  const i = cases.findIndex((x) => x.slug === slug);
  const c = cases[i];
  const next = cases[(i + 1) % cases.length];
  const t = UI[lang];
  const other = lang === 'en' ? 'ar' : 'en';
  const home = `${P}${lang === 'ar' ? 'ar/' : ''}`;
  const arr = lang === 'ar' ? '←' : '→';
  const facts = [[t.client, c.client], [t.year, c.year], [t.role, c.role[lang]], [t.deliverables, c.deliverables[lang]]];
  const nums = c.results.filter((r) => r.v);
  const part = (n, h, p) => `<section class="case__part"><h2><span>${pad(n)}</span>${h}</h2><p>${esc(p)}</p></section>`;
  return `
<header class="nav is-solid">
  <a class="nav__logo" href="${home}" aria-label="${esc(site.name[lang])}"><span class="nav__mark">${esc(site.first[lang][0])}</span><span class="nav__name">${esc(site.name[lang])}</span></a>
  <div class="nav__end">
    <a class="nav__lang" href="${caseHref(other, P, slug)}" hreflang="${other}" lang="${other}" onclick="try{localStorage.lang='${other}'}catch(e){}" aria-label="${t.langLabel}">${t.langCode}</a>
    <a class="btn btn--sm btn--ghost" href="${home}#work">${lang === 'ar' ? '→' : '←'} ${t.allWork}</a>
  </div>
</header>
<main class="case">
  <p class="eyebrow">${t.caseStudy} · ${esc(c.client)}</p>
  <h1 class="case__title">${esc(c.title[lang])}</h1>
  <p class="case__lede">${esc(c.lede[lang])}</p>
  <dl class="case__facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  <div class="case__hero">${caseMedia(c.works[0], lang, P, true)}</div>
  ${part(1, t.challenge, c.challenge[lang])}
  ${part(2, t.solution, c.solution[lang])}
  ${c.works.length > 1 ? `<div class="case__gallery">${c.works.slice(1).map((id) => caseMedia(id, lang, P, false)).join('')}</div>` : ''}
  ${part(3, t.result, c.result[lang])}
  ${nums.length ? `<dl class="case__nums">${nums.map((r) => `<div><dt>${esc(r.k[lang])}</dt><dd>${esc(r.v)}</dd></div>`).join('')}</dl>` : ''}
  ${next && next !== c ? `<a class="case__next" href="${caseHref(lang, P, next.slug)}"><small>${t.nextCase}</small><b>${esc(next.title[lang])} ${arr}</b></a>` : ''}
</main>
<footer class="foot">
  <span>© ${new Date().getFullYear()} ${esc(site.name[lang])}. ${t.rights}</span>
  <span>${esc(site.location[lang])}</span>
  <a href="${home}#work">${t.allWork}</a>
</footer>`;
}
