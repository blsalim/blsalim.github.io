const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const rtl = root.dir === 'rtl';
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const buzz = (ms = 8) => { try { if (coarse && !reduced && navigator.vibrate && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate(ms); } catch (e) {} };
const conn = navigator.connection || {};
const lite = reduced || conn.saveData || /(^|-)2g/.test(conn.effectiveType || '');

try { sessionStorage.seen = 1; } catch (e) {}

/* language preference */
$$('[data-lang]').forEach((a) => a.addEventListener('click', () => { try { localStorage.lang = a.dataset.lang; } catch (e) {} }));

/* live clock */
const clocks = $$('.clock');
const tick = () => {
  const s = new Intl.DateTimeFormat(rtl ? 'ar-JO-u-nu-latn' : 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone: clocks[0]?.dataset.tz }).format(new Date());
  clocks.forEach((c) => (c.textContent = s));
};
if (clocks.length) { tick(); setInterval(tick, 15000); }

/* nav: solid + hide on scroll down */
const nav = $('.nav');
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  nav.classList.toggle('is-solid', y > 40);
  nav.classList.toggle('is-hidden', y > 400 && y > lastY && !root.classList.contains('menu-open'));
  lastY = y;
}, { passive: true });

/* mobile menu */
const burger = $('.nav__burger'), menu = $('#menu');
const setMenu = (open) => {
  burger.setAttribute('aria-expanded', open);
  menu.hidden = !open;
  root.classList.toggle('menu-open', open);
  root.style.overflow = open ? 'hidden' : '';
};
burger?.addEventListener('click', () => setMenu(menu.hidden));
menu?.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
addEventListener('keydown', (e) => e.key === 'Escape' && !menu.hidden && setMenu(false));

/* rotating roles */
const roles = $$('.role');
if (roles.length > 1 && !reduced) {
  let i = 0;
  setInterval(() => {
    const cur = roles[i];
    cur.classList.replace('is-on', 'is-out');
    setTimeout(() => cur.classList.remove('is-out'), 700);
    i = (i + 1) % roles.length;
    roles[i].classList.add('is-on');
  }, 2600);
}

/* reveal on scroll */
const io = new IntersectionObserver((entries) => {
  let n = 0;
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.style.setProperty('--s', n++);
    en.target.classList.add('in');
    io.unobserve(en.target);
  });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
$$('.reveal, .grid > .card').forEach((el) => io.observe(el));

/* masonry: exact row spans from each card's aspect ratio (keeps array order, no gaps) */
const grids = $$('.grid');
function layout() {
  grids.forEach((g) => {
    if (g.offsetParent === null) return;
    const cols = +getComputedStyle(g).getPropertyValue('--cols') || 2;
    const gap = parseFloat(getComputedStyle(g).columnGap) || 0;
    const colW = (g.clientWidth - gap * (cols - 1)) / cols;
    g.classList.add('is-masonry');
    $$(':scope > .card', g).forEach((c) => {
      const span = c.classList.contains('card--land') && cols > 1 ? 2 : 1;
      const w = colW * span + gap * (span - 1);
      const h = (w * c.dataset.h) / c.dataset.w;
      c.style.gridRowEnd = `span ${Math.ceil((h + gap) / 2)}`;
    });
  });
}
let raf;
const relayout = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(layout); };
new ResizeObserver(relayout).observe($('.work') || document.body);
layout();

/* filters */
const chips = $$('.chip');
chips.forEach((chip) => chip.addEventListener('click', () => {
  const f = chip.dataset.filter;
  const apply = () => {
    chips.forEach((c) => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-selected', on); });
    $$('.cat').forEach((cat) => (cat.hidden = f !== 'all' && cat.dataset.cat !== f));
    layout();
  };
  document.startViewTransition && !reduced ? document.startViewTransition(apply) : apply();
}));

/* video previews: hover on desktop, in-view autoplay on touch + hero */
const playing = new Set();
function preview(card, on) {
  if (lite) return;
  let v = card._v;
  if (on) {
    if (!v) {
      v = card._v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'none' });
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.src = card.dataset.preview;
      v.addEventListener('playing', () => card.classList.add('is-playing'));
      $('.card__media', card).append(v);
    }
    v.play().catch(() => {});
    playing.add(card);
    if (!fine && playing.size > 3) { const first = playing.values().next().value; if (first !== card) preview(first, false); }
  } else if (v) {
    v.pause();
    card.classList.remove('is-playing');
    playing.delete(card);
  }
}
const videoCards = $$('.card[data-kind="video"]');
if (fine) {
  videoCards.filter((c) => !c.classList.contains('reel')).forEach((c) => {
    c.addEventListener('pointerenter', () => preview(c, true));
    c.addEventListener('pointerleave', () => preview(c, false));
  });
}
const vio = new IntersectionObserver((es) => es.forEach((e) => preview(e.target, e.isIntersecting)), { threshold: 0.6 });
videoCards.filter((c) => !fine || c.classList.contains('reel')).forEach((c) => vio.observe(c));

/* hero parallax */
const reels = $('.hero__reels');
if (fine && reels && !reduced) {
  $('.hero').addEventListener('pointermove', (e) => {
    reels.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * 24).toFixed(1));
    reels.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * 18).toFixed(1));
  });
}

/* custom cursor */
if (fine && !reduced) {
  const cur = $('.cursor'), label = $('.cursor__label');
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => cur.classList.remove('is-hidden'));
  (function loop() { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor]');
    cur.classList.toggle('is-label', !!t);
    label.textContent = t ? t.dataset.cursor : '';
  });
  /* magnetic buttons */
  $$('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const k = 0.25;
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * k}px, ${(e.clientY - r.top - r.height / 2) * k * 1.3}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1)'; el.style.transform = ''; setTimeout(() => (el.style.transition = ''), 600); });
  });
}

/* lightbox */
const lb = $('.lb'), stage = $('.lb__stage');
let list = [], idx = 0;
// 1080p on tablets/desktops; on phones only when the connection is known to be fast
const hd = () => !conn.saveData && (!conn.effectiveType || conn.effectiveType === '4g') && Math.max(innerWidth, innerHeight) * (devicePixelRatio || 1) >= 1400 && Math.min(innerWidth, innerHeight) >= 700;
function show(i, from = 0) {
  idx = (i + list.length) % list.length;
  const c = list[idx];
  stage.querySelector('video')?.pause();
  let el;
  if (c.dataset.kind === 'video') {
    el = document.createElement('video');
    Object.assign(el, { controls: true, autoplay: true, playsInline: true, preload: 'auto', poster: c.dataset.poster });
    el.setAttribute('playsinline', '');
    el.src = (hd() && c.dataset.hd) || c.dataset.sd;
    el.width = c.dataset.w; el.height = c.dataset.h;
  } else {
    el = document.createElement('img');
    el.srcset = c.dataset.full; el.sizes = '100vw'; el.alt = c.dataset.title; el.decoding = 'async';
    el.width = c.dataset.w; el.height = c.dataset.h;
  }
  if (from) el.classList.add(from > 0 ? 'in-end' : 'in-start');
  stage.replaceChildren(el);
  lb.style.removeProperty('--fade');
  $('.lb__title').textContent = c.dataset.title;
  $('.lb__sub').textContent = [c.dataset.client, c.dataset.cat].filter(Boolean).join(' · ');
  $('.lb__desc').textContent = c.dataset.desc || '';
  $('.lb__count').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  $$('.lb__btn[data-dir]').forEach((b) => (b.hidden = list.length < 2));
}
function open(card) {
  const scope = card.closest('.work, .hero');
  list = $$('.card', scope).filter((c) => c.offsetParent !== null);
  playing.forEach((c) => preview(c, false));
  lb.showModal();
  buzz(10);
  root.style.overflow = 'hidden';
  root.classList.add('lb-open');
  history.pushState({ lb: 1 }, '');
  show(list.indexOf(card));
}
function close() {
  if (!lb.open) return;
  stage.querySelector('video')?.pause();
  stage.replaceChildren();
  lb.close();
}
lb.addEventListener('close', () => { root.style.overflow = ''; root.classList.remove('lb-open'); lb.style.removeProperty('--fade'); stage.replaceChildren(); if (history.state?.lb) history.back(); });
addEventListener('popstate', () => { if (lb.open) close(); if (feed?.open) feed.close(); });
document.addEventListener('click', (e) => { const c = e.target.closest('.card'); if (c) open(c); });
$('.lb__close').addEventListener('click', close);
$$('.lb__btn[data-dir]').forEach((b) => b.addEventListener('click', () => { const d = +b.dataset.dir; show(idx + d, rtl ? -d : d); }));
lb.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') show(idx + (rtl ? -1 : 1), 1);
  if (e.key === 'ArrowLeft') show(idx + (rtl ? 1 : -1), -1);
});
lb.addEventListener('click', (e) => e.target === stage && !moved && close());

/* lightbox touch gestures: drag sideways to browse, drag down to close, double-tap to zoom */
let drag = null, moved = false, lastTap = { t: 0, x: 0, y: 0 };
const spring = 'transform .45s cubic-bezier(.2,.8,.2,1)';
stage.addEventListener('pointerdown', (e) => {
  const m = stage.firstElementChild;
  if (!m || e.pointerType === 'mouse') return;
  if (m.tagName === 'VIDEO' && e.clientY > m.getBoundingClientRect().bottom - 60) return; // keep native controls usable
  moved = false;
  drag = { x: e.clientX, y: e.clientY, t: performance.now(), m, axis: null, id: e.pointerId, ox: parseFloat(m.dataset.ox || 50), oy: parseFloat(m.dataset.oy || 50) };
});
stage.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y, m = drag.m;
  if (!drag.axis) {
    if (Math.hypot(dx, dy) < 8) return;
    drag.axis = m.classList.contains('is-zoom') ? 'pan' : Math.abs(dx) > Math.abs(dy) ? 'x' : dy > 0 ? 'y' : 'none';
    moved = true;
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    m.style.transition = 'none';
  }
  if (drag.axis === 'pan') {
    const r = m.getBoundingClientRect();
    m.dataset.ox = Math.max(0, Math.min(100, drag.ox - (dx / r.width) * 100));
    m.dataset.oy = Math.max(0, Math.min(100, drag.oy - (dy / r.height) * 100));
    m.style.transformOrigin = `${m.dataset.ox}% ${m.dataset.oy}%`;
  } else if (drag.axis === 'x') m.style.transform = `translateX(${dx}px) rotate(${dx / 45}deg)`;
  else if (drag.axis === 'y') {
    const p = Math.min(dy / 420, 1);
    m.style.transform = `translateY(${dy}px) scale(${1 - p * 0.28})`;
    lb.style.setProperty('--fade', (1 - p * 0.85).toFixed(3));
  }
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const { m, axis } = drag, dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  const v = Math.abs(axis === 'x' ? dx : dy) / Math.max(1, performance.now() - drag.t);
  drag = null;
  if (!axis) { // a tap: double-tap toggles zoom on images
    const now = performance.now();
    if (m.tagName === 'IMG' && now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
      const r = m.getBoundingClientRect();
      m.dataset.ox = ((e.clientX - r.left) / r.width) * 100; m.dataset.oy = ((e.clientY - r.top) / r.height) * 100;
      m.style.transformOrigin = `${m.dataset.ox}% ${m.dataset.oy}%`;
      m.classList.toggle('is-zoom'); buzz(6); lastTap.t = 0; return;
    }
    lastTap = { t: now, x: e.clientX, y: e.clientY };
    return;
  }
  m.style.transition = spring;
  if (axis === 'x' && list.length > 1 && (Math.abs(dx) > 70 || v > 0.45)) {
    const fwd = (dx < 0) !== rtl;
    m.style.transform = `translateX(${dx < 0 ? -110 : 110}vw) rotate(${dx < 0 ? -8 : 8}deg)`;
    buzz(8);
    setTimeout(() => show(idx + (fwd ? 1 : -1), dx < 0 ? 1 : -1), 170);
    return;
  }
  if (axis === 'y' && (dy > 120 || v > 0.6)) {
    m.style.transform = 'translateY(70vh) scale(.6)';
    lb.style.setProperty('--fade', 0);
    buzz(8);
    setTimeout(close, 220);
    return;
  }
  m.style.transform = '';
  lb.style.removeProperty('--fade');
}
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);
stage.addEventListener('dblclick', (e) => { // mouse double-click zoom
  const m = e.target.closest('img'); if (!m) return;
  const r = m.getBoundingClientRect();
  m.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  m.classList.toggle('is-zoom');
});

/* touch feel: press-scale, ripple, light haptics */
const pressables = '.card, .btn, .chip, .nav__lang, .nav__burger, .lb__btn';
document.addEventListener('pointerdown', (e) => {
  const el = e.target.closest(pressables);
  if (!el || e.button > 0) return;
  el.classList.add('is-press');
  if (coarse && el.dataset.kind === 'video') preview(el, true); // touch = instant preview
}, { passive: true });
const unpress = () => $$('.is-press').forEach((x) => x.classList.remove('is-press'));
['pointerup', 'pointercancel', 'dragstart'].forEach((t) => document.addEventListener(t, unpress, { passive: true }));
addEventListener('scroll', unpress, { passive: true });
document.addEventListener('click', (e) => {
  const el = e.target.closest(pressables);
  if (!el || reduced) return;
  const r = el.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'ripple';
  s.style.left = `${(e.clientX || r.left + r.width / 2) - r.left}px`;
  s.style.top = `${(e.clientY || r.top + r.height / 2) - r.top}px`;
  el.append(s);
  s.addEventListener('animationend', () => s.remove());
  if (!el.classList.contains('card')) buzz(5);
});

/* mobile dock: quick reels button once past the hero, hidden at the outro */
const dock = $('.dock');
if (dock) {
  const seen = new Map();
  const dio = new IntersectionObserver((es) => {
    es.forEach((e) => seen.set(e.target, e.isIntersecting || (e.target.matches('.hero__cta') && e.boundingClientRect.top > 0)));
    dock.classList.toggle('is-on', ![...seen.values()].some(Boolean));
  });
  [$('.hero__cta'), $('.outro')].forEach((x) => x && dio.observe(x));
}

/* hero reels on touch: start centred on the 2nd card */
if (coarse && reels && reels.scrollWidth > reels.clientWidth && scrollY < 10) {
  const c = reels.children[1];
  if (c) reels.scrollLeft += c.getBoundingClientRect().left + c.offsetWidth / 2 - reels.getBoundingClientRect().left - reels.clientWidth / 2;
}

/* marquee reacts to scroll speed and direction */
const marq = $('.marquee__track');
if (marq && !reduced && marq.getAnimations) {
  const anim = marq.getAnimations()[0];
  let vel = 0, last = scrollY, live = false, raf2;
  const step = () => {
    const d = scrollY - last; last = scrollY;
    vel = vel * 0.9 + d * 0.1;
    const k = Math.min(Math.abs(vel) * 0.4, 6);
    if (anim) anim.playbackRate = vel < -0.3 ? -1 - k : 1 + k;
    if (live) raf2 = requestAnimationFrame(step);
  };
  new IntersectionObserver(([e]) => { live = e.isIntersecting; cancelAnimationFrame(raf2); if (live) { last = scrollY; step(); } }).observe(marq);
}

/* showcase: full-screen vertical swipe through every work (strongest first), one video plays at a time */
const feed = $('.feed'), flist = $('.feed__list'), snd = $('.feed__sound'), fcount = $('.feed__count');
let unmuted = false, fio = null;
const srcOf = (c) => (hd() && c.dataset.hd) || c.dataset.sd;
function playItem(s) {
  if (fcount) fcount.textContent = `${String([...flist.children].indexOf(s) + 1).padStart(2, '0')} / ${String(flist.children.length).padStart(2, '0')}`;
  feed.classList.toggle('is-img', !s._v);
  const v = s._v;
  if (!v) return;
  if (!v.src) v.src = srcOf(s._c);
  v.muted = !unmuted;
  v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
  const n = s.nextElementSibling;
  const nv = n?._v;
  if (nv && !nv.src && !conn.saveData) { nv.preload = 'metadata'; nv.src = srcOf(n._c); }
}
// featured works first (in the hero's order), then everything else as on the page
function showOrder() {
  const all = $$('.work .card');
  const top = $$('.hero__reels .card').map((h) => all.find((c) => c.dataset.title === h.dataset.title)).filter(Boolean);
  return [...top, ...all.filter((c) => !top.includes(c))];
}
// show the small cover that is already on screen until the big file arrives
function placeholder(el, c) {
  const src = c.querySelector('img')?.currentSrc;
  if (src) el.style.background = `#000 url("${src}") center / ${el.tagName === 'VIDEO' && innerWidth < 700 && !c.classList.contains('card--land') ? 'cover' : 'contain'} no-repeat content-box`;
}
// warm up the first showcase slides when the browser is idle
const warm = () => {
  if (conn.saveData || !feed) return;
  showOrder().slice(0, 3).forEach((c) => {
    if (c.dataset.kind === 'image') { const i = new Image(); i.sizes = '100vw'; i.srcset = c.dataset.full; }
    else { const i = new Image(); i.src = c.dataset.poster; }
  });
};
addEventListener('load', () => (window.requestIdleCallback || setTimeout)(warm, { timeout: 2500 }));
function openFeed() {
  const items = showOrder();
  if (!feed || !items.length) return;
  flist.replaceChildren(...items.map((c) => {
    const s = document.createElement('section');
    s.className = 'feed__item';
    s._c = c;
    const isV = c.dataset.kind === 'video';
    s.innerHTML = (isV ? '<video playsinline loop preload="none"></video>' : '<img alt="" decoding="async" loading="lazy" sizes="100vw">') + '<div class="feed__meta"><p class="feed__title"></p><p class="feed__sub"></p></div>' + (isV ? '<div class="feed__bar"><i></i></div>' : '');
    if (+c.dataset.w > +c.dataset.h) s.classList.add('is-land');
    s.querySelector('.feed__title').textContent = c.dataset.title;
    s.querySelector('.feed__sub').textContent = [c.dataset.client, c.dataset.cat].filter(Boolean).join(' · ');
    if (!isV) {
      const im = s.querySelector('img');
      if (items.indexOf(c) < 3) im.loading = 'eager';
      im.srcset = c.dataset.full;
      placeholder(im, c);
      s.classList.add('feed__item--img');
      return s;
    }
    const v = (s._v = s.querySelector('video'));
    v.poster = c.dataset.poster;
    placeholder(v, c);
    const bar = s.querySelector('.feed__bar i');
    v.addEventListener('timeupdate', () => { bar.style.transform = `scaleX(${v.currentTime / (v.duration || 1)})`; });
    s.addEventListener('click', () => {
      if (!unmuted) { unmuted = true; v.muted = false; feed.classList.add('is-sound'); buzz(6); return; }
      if (v.paused) v.play(); else v.pause();
      s.classList.toggle('is-paused', v.paused);
    });
    return s;
  }));
  playing.forEach((c) => preview(c, false));
  feed.showModal();
  feed.classList.toggle('is-sound', unmuted);
  root.style.overflow = 'hidden';
  root.classList.add('lb-open');
  history.pushState({ lb: 1 }, '');
  buzz(10);
  flist.scrollTop = 0;
  fio = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) playItem(e.target); else e.target._v?.pause();
  }), { root: flist, threshold: 0.65 });
  [...flist.children].forEach((s) => fio.observe(s));
}
if (feed) {
  $$('[data-feed]').forEach((b) => b.addEventListener('click', openFeed));
  $('.feed__close').addEventListener('click', () => feed.close());
  snd.addEventListener('click', () => {
    unmuted = true;
    feed.classList.add('is-sound');
    flist.querySelectorAll('video').forEach((v) => { if (!v.paused) v.muted = false; });
  });
  feed.addEventListener('keydown', (e) => {
    const k = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (k) { e.preventDefault(); flist.scrollBy({ top: k * flist.clientHeight, behavior: 'smooth' }); }
  });
  feed.addEventListener('close', () => {
    fio?.disconnect();
    flist.querySelectorAll('video').forEach((v) => v.pause());
    flist.replaceChildren();
    root.style.overflow = '';
    root.classList.remove('lb-open');
    if (history.state?.lb) history.back();
  });
}

/* scroll progress fallback for browsers without scroll-driven animations */
const bar = $('.progress');
if (bar && !CSS.supports('animation-timeline: scroll()')) {
  const upd = () => { bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; };
  addEventListener('scroll', upd, { passive: true }); upd();
}

/* offline-friendly: cache pages and images once seen (handy when showing work on a weak connection) */
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  addEventListener('load', () => {
    const root = new URL('./', $('link[rel="manifest"]')?.href || location.href).href;
    navigator.serviceWorker.register(root + 'sw.js', { scope: root }).catch(() => {});
  });
}
