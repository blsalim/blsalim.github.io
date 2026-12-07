// Build-time renderer: turns src/content/* into static HTML (one page per language).
import fs from 'node:fs';
import { site } from './content/site.js';
import { works } from './content/works.js';

// PREVIEW=1 builds a light copy (WebP only, 720p video) for online previews
const PREVIEW = !!process.env.PREVIEW;
const mediaDb = JSON.parse(fs.readFileSync(new URL('./content/media.json', import.meta.url), 'utf8'));

const UI = {
  en: {
    work: 'Work', services: 'Services', about: 'About', contact: 'Contact', talk: "Let's talk",
    available: 'Available for new projects', busy: 'Currently booked',
    viewWork: 'View work', scroll: 'Scroll', selected: 'Selected Work', all: 'All',
    trusted: 'Brands I’ve worked with', whatIDo: 'What I do', aboutMe: 'About me', toolkit: 'Toolkit',
    project: 'Have a project in mind?', lets: ["Let's work", 'together'], email: 'Email', whatsapp: 'WhatsApp',
    instagram: 'Instagram', behance: 'Behance', linkedin: 'LinkedIn', youtube: 'YouTube',
    local: 'Local time', top: 'Back to top', rights: 'All rights reserved.', menu: 'Menu', close: 'Close',
    play: 'Play', view: 'View', prev: 'Previous', next: 'Next', langLabel: 'العربية', langCode: 'AR',
    swipe: 'Swipe', feed: 'Watch reels', sound: 'Tap for sound', muted: 'Muted', gest: 'Swipe ← → to browse · drag down to close', reply: 'Usually replies within 24 hours', hello: 'Hi Bilal, I would like a quote for a project.',
    metaDesc: (n) => `${n} — graphic designer, video editor and motion designer. Selected work in design, editing and motion graphics.`,
  },
  ar: {
    work: 'الأعمال', services: 'الخدمات', about: 'عنّي', contact: 'تواصل', talk: 'خلّينا نحكي',
    available: 'متاح لمشاريع جديدة', busy: 'محجوز حالياً',
    viewWork: 'شوف الأعمال', scroll: 'انزل', selected: 'أعمال مختارة', all: 'الكل',
    trusted: 'براندات اشتغلت معها', whatIDo: 'شو بقدّم', aboutMe: 'عنّي', toolkit: 'الأدوات',
    project: 'عندك مشروع ببالك؟', lets: ['يلا نشتغل', 'سوا'], email: 'إيميل', whatsapp: 'واتساب',
    instagram: 'إنستغرام', behance: 'بيهانس', linkedin: 'لينكدإن', youtube: 'يوتيوب',
    local: 'الوقت المحلي', top: 'لفوق', rights: 'جميع الحقوق محفوظة.', menu: 'القائمة', close: 'إغلاق',
    play: 'تشغيل', view: 'عرض', prev: 'السابق', next: 'التالي', langLabel: 'English', langCode: 'EN',
    swipe: 'اسحب', feed: 'شوف الريلز', sound: 'اكبس للصوت', muted: 'بدون صوت', gest: 'اسحب يمين ويسار للتنقل · لتحت للإغلاق', reply: 'عادةً بردّ خلال 24 ساعة', hello: 'مرحبا بلال، بدي عرض سعر لمشروع.',
    metaDesc: (n) => `${n} — مصمم جرافيك ومونتير وموشن ديزاينر. أعمال مختارة بالتصميم والمونتاج والموشن جرافيك.`,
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
  const cat = site.categories.find((c) => c.id === w.category);
  const ratio = `${m.w}/${m.h}`;
  const orient = m.w > m.h * 1.1 ? 'land' : m.h > m.w * 1.4 ? 'tall' : 'port';
  const common = `class="card card--${m.kind} card--${orient} ${cls}" style="--ar:${ratio};--c:${m.color}" data-group="${group}" data-title="${esc(title)}" data-client="${esc(w.client || '')}" data-cat="${esc(cat?.[lang] || '')}" data-desc="${esc(w.desc?.[lang] || '')}" data-w="${m.w}" data-h="${m.h}"`;
  const meta = `<span class="card__meta"><span class="card__idx">${pad(i + 1)}</span><span class="card__txt"><span class="card__title">${esc(title)}</span><span class="card__sub">${esc(w.client || '')}${w.year ? ` · ${w.year}` : ''}</span></span></span>`;
  if (m.kind === 'video') {
    const pic = picture(m, base, m.poster, { sizes, alt: null, eager });
    return `<button type="button" ${common} data-kind="video" data-preview="${base}/preview.mp4" data-sd="${base}/720.mp4"${m.hd && !PREVIEW ? ` data-hd="${base}/1080.mp4"` : ''} data-poster="${base}/poster-${m.poster.at(-1)}.webp" data-cursor="${t.play}" aria-label="${t.play}: ${esc(title)}"><span class="card__media">${pic}</span><span class="card__badge">${playIco}${orient === 'land' ? '16:9' : orient === 'tall' ? '9:16' : '4:5'} · ${fmtDur(m.duration)}</span>${meta}</button>`;
  }
  const pic = picture(m, base, m.widths, { sizes, alt: null, eager, prefix: '' });
  const big = m.widths.filter((x) => x >= 960);
  return `<button type="button" ${common} data-kind="image" data-full="${(big.length ? big : m.widths).map((x) => `${base}/${x}.webp ${x}w`).join(', ')}" data-cursor="${t.view}" aria-label="${t.view}: ${esc(title)}"><span class="card__media">${pic}</span>${meta}</button>`;
}

function marquee(items) {
  const row = items.map((c) => `<span>${esc(c)}</span><i aria-hidden="true">✦</i>`).join('');
  return `<div class="marquee" aria-hidden="true"><div class="marquee__track">${row}${row}</div></div>`;
}

export function renderHead(lang, P) {
  const t = UI[lang];
  const name = site.name[lang];
  const desc = t.metaDesc(name);
  const first = works.find((w) => mediaDb[w.media]?.kind === 'image');
  const og = first ? `${site.url}/media/${first.media}/${mediaDb[first.media].widths.find((x) => x >= 960)}.webp` : '';
  const url = lang === 'ar' ? `${site.url}/ar/` : `${site.url}/`;
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: site.name.en, alternateName: site.name.ar, url: site.url, jobTitle: site.roles.en.join(', '), address: { '@type': 'PostalAddress', addressLocality: 'Amman', addressCountry: 'JO' }, sameAs: ['instagram', 'behance', 'linkedin', 'youtube'].map((k) => site.contact[k]).filter(Boolean) };
  return `<title>${esc(name)} — ${esc(site.roles[lang].join(' · '))}</title>
    <meta name="description" content="${esc(desc)}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="en" href="${site.url}/"><link rel="alternate" hreflang="ar" href="${site.url}/ar/"><link rel="alternate" hreflang="x-default" href="${site.url}/">
    <meta property="og:type" content="website"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">${og ? `<meta property="og:image" content="${og}">` : ''}<meta name="twitter:card" content="summary_large_image">
    <link rel="preload" href="${P}fonts/readex-${lang === 'ar' ? 'arabic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
    <script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

export function renderBody(lang, P) {
  const t = UI[lang];
  const other = lang === 'en' ? 'ar' : 'en';
  const otherHref = lang === 'en' ? `${P}ar/` : `${P}`;
  const featured = works.filter((w) => w.featured && mediaDb[w.media]).slice(0, 4);
  const c = site.contact;
  const links = [
    c.email && ['email', `mailto:${c.email}`, c.email],
    c.whatsapp && ['whatsapp', `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(t.hello)}`, '+' + c.whatsapp],
    ...['instagram', 'behance', 'linkedin', 'youtube'].map((k) => c[k] && [k, c[k], '']),
  ].filter(Boolean);
  const nav = [['work', '#work'], ['services', '#services'], ['about', '#about'], ['contact', '#contact']];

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
    <a class="btn btn--sm magnetic" href="#contact">${t.talk}</a>
    <button class="nav__burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="${t.menu}"><span></span><span></span></button>
  </div>
</header>
<div class="menu" id="menu" hidden>
  <nav>${nav.map(([k, h], i) => `<a href="${h}" style="--i:${i}"><small>${pad(i + 1)}</small>${t[k]}</a>`).join('')}</nav>
  <div class="menu__foot">${links.map(([k, h]) => `<a href="${h}" target="_blank" rel="noopener">${t[k]}</a>`).join('')}<a href="${otherHref}" lang="${other}" data-lang="${other}">${t.langLabel}</a></div>
</div>

<main id="top">
  <section class="hero">
    <div class="hero__meta">
      <span class="pill"><i class="dot${site.available ? '' : ' dot--off'}"></i>${site.available ? t.available : t.busy}</span>
      <span class="hero__loc">${esc(site.location[lang])} · <time class="clock" data-tz="${site.timezone}">--:--</time></span>
    </div>
    <h1 class="hero__title"><span class="sr">${esc(site.name[lang])} — ${esc(site.roles[lang].join(', '))}</span>
      <span class="line" aria-hidden="true"><span>${esc(site.first[lang])}</span></span>
      <span class="line line--2" aria-hidden="true"><span>${esc(site.last[lang])}</span></span>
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
    ${marquee(site.clients)}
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
  </section>

  <section class="services" id="services">
    <header class="sec-head"><h2 class="sec-title reveal">${t.whatIDo}</h2></header>
    <ol class="svc">${site.services.map((s, i) => `<li class="svc__row reveal"><span class="svc__num">${pad(i + 1)}</span><h3>${esc(s[lang])}</h3><p>${esc(s.d[lang])}</p><span class="svc__arrow">${arrow}</span></li>`).join('')}</ol>
  </section>

  <section class="about" id="about">
    <p class="eyebrow">${t.aboutMe}</p>
    <p class="about__text">${words(site.about[lang])}</p>
    <div class="about__tools"><p class="eyebrow">${t.toolkit}</p><ul>${site.tools.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  </section>

  <section class="contact" id="contact">
    <p class="eyebrow">${t.project}</p>
    <a class="contact__big magnetic" href="${links[0]?.[1] || '#'}" data-cursor="${t.talk}"><span class="line"><span>${t.lets[0]}</span></span><span class="line"><span>${t.lets[1]} ${arrow}</span></span></a>
    <p class="contact__note"><i class="dot"></i>${t.reply}</p>
    <div class="contact__links">${links.map(([k, h, label]) => `<a class="btn btn--ghost magnetic" href="${h}" ${k === 'email' ? '' : 'target="_blank" rel="noopener"'}>${t[k]}${label ? `<small>${esc(label)}</small>` : ''}${arrow}</a>`).join('')}</div>
  </section>
</main>

<footer class="foot">
  <span>© <span class="year">${new Date().getFullYear()}</span> ${esc(site.name[lang])}. ${t.rights}</span>
  <span>${t.local}: <time class="clock" data-tz="${site.timezone}">--:--</time></span>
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
  <button type="button" class="feed__sound" aria-pressed="false"><span class="on">${t.sound}</span></button>
</dialog>
<nav class="dock" aria-label="${t.contact}">
  <a class="btn btn--accent" href="#contact">${t.talk}${arrow}</a>
  <button type="button" class="btn btn--ghost dock__alt" data-feed aria-label="${t.feed}">${playIco}</button>
</nav>`;
}
