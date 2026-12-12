/**
 * بيعمل ملف PDF للبورتفوليو (عربي وإنجليزي) وصور معاينة الرابط (واتساب) من نفس محتوى الموقع.
 * شغّله بعد أي تغيير بالأعمال أو النصوص:  npm run print
 * بيحتاج Google Chrome أو Microsoft Edge مثبّت على الجهاز.
 * النتيجة: public/Bilal-Abusalim-Portfolio-EN.pdf و -AR.pdf  +  public/og-en.jpg و og-ar.jpg
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import QRCode from 'qrcode';
import { site } from '../src/content/site.js';
import { works } from '../src/content/works.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const TMP = path.join(ROOT, '.print');
fs.mkdirSync(TMP, { recursive: true });
const media = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/media.json'), 'utf8'));
const browser = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => fs.existsSync(p));
if (!browser) throw new Error('Chrome or Edge is needed to make the PDF');

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const pad = (n) => String(n).padStart(2, '0');
const host = site.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const T = {
  en: { portfolio: 'Portfolio', about: 'About', lead: 'What I lead', brands: 'Brands I work with', toolkit: 'Toolkit', page: 'Page',
    thanks: ['Thanks for', 'watching.'], watch: 'Watch every video with sound, full screen:', more: 'Selected work', video: 'Video', scan: 'Scan to open the full showcase' },
  ar: { portfolio: 'ملف الأعمال', about: 'نبذة', lead: 'مجالات أقودها', brands: 'علامات تجارية أعمل معها', toolkit: 'الأدوات', page: 'صفحة',
    thanks: ['شكراً', 'على المشاهدة.'], watch: 'شاهد كل الفيديوهات بالصوت وبملء الشاشة:', more: 'أعمال مختارة', video: 'فيديو', scan: 'امسح الرمز لفتح العرض الكامل' },
};
const clientOf = (w, l) => (typeof w.client === 'object' ? w.client[l] || w.client.en : w.client || '');
const nameOf = (x, l) => (typeof x === 'string' ? x : x[l] || x.en);
// light JPEG copies keep the PDF small enough for WhatsApp (Chrome embeds JPEG as-is)
const IMG = path.join(TMP, 'img');
fs.mkdirSync(IMG, { recursive: true });
for (const w of works) {
  const m = media[w.media];
  if (!m) continue;
  const src = m.kind === 'video' ? path.join(PUB, 'media', w.media, `poster-${m.poster.at(-1)}.webp`) : path.join(PUB, 'media', w.media, `${m.widths.find((x) => x >= 1600) || m.widths.at(-1)}.webp`);
  await sharp(src).resize({ width: m.kind === 'video' ? (m.w > m.h ? 1280 : 720) : 1000 }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(IMG, `${w.media}.jpg`));
}
const img = (w) => `${pathToFileURL(IMG).href}/${w.media}.jpg`;
const light = (w) => media[w.media].color === '#f8f8f8';
const fmtDur = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;

const css = (l) => `
@font-face { font-family: Readex; src: url('fonts/readex-latin.woff2') format('woff2'); font-weight: 160 700; unicode-range: U+0000-00FF, U+2000-206F, U+2190-21FF; }
@font-face { font-family: Readex; src: url('fonts/readex-arabic.woff2') format('woff2'); font-weight: 160 700; unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
* { box-sizing: border-box; margin: 0; padding: 0; }
:root { --bg: #0b0b0c; --fg: #f2f0eb; --mute: #8d8c91; --line: #232326; --accent: #d4ff3f; }
html, body { background: var(--bg); color: var(--fg); font-family: Readex, 'Segoe UI', sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
@page { size: 1920px 1080px; margin: 0; }
.p { position: relative; width: 1920px; height: 1080px; padding: 80px 88px; overflow: hidden; page-break-after: always; display: flex; flex-direction: column; }
.p:last-child { page-break-after: auto; }
.top, .bot { display: flex; justify-content: space-between; align-items: center; font-size: 18px; color: var(--mute); letter-spacing: ${l === 'ar' ? '0' : '.14em'}; text-transform: uppercase; }
.bot { margin-top: auto; padding-top: 28px; border-top: 1px solid var(--line); letter-spacing: 0; text-transform: none; }
.mark { width: 44px; height: 44px; border-radius: 50%; background: var(--accent); color: var(--bg); display: grid; place-items: center; font-weight: 700; font-size: 20px; letter-spacing: 0; }
.eyebrow { color: var(--mute); font-size: 18px; letter-spacing: ${l === 'ar' ? '0' : '.16em'}; text-transform: uppercase; }
h1 { font-size: ${l === 'ar' ? '210px' : '230px'}; line-height: ${l === 'ar' ? '1.08' : '.86'}; font-weight: ${l === 'ar' ? 700 : 600}; letter-spacing: ${l === 'ar' ? '0' : '-.055em'}; text-transform: uppercase; }
h1 .l2 { color: var(--accent); display: block; }
h2 { font-size: 104px; line-height: 1; font-weight: 600; letter-spacing: ${l === 'ar' ? '0' : '-.045em'}; }
h2 sup { font-size: 26px; color: var(--mute); font-weight: 500; vertical-align: top; margin-inline-start: 10px; letter-spacing: 0; }
.cover { flex-direction: row; }
.cover .txt { flex: 1; display: flex; flex-direction: column; }
.cover .txt h1 { margin-top: auto; font-size: ${l === 'ar' ? '200px' : '200px'}; }
.cover .role { font-size: 40px; margin-top: 40px; font-weight: 500; }
.cover .roles { font-size: 22px; color: var(--mute); margin-top: 14px; }
.cover .url { margin-top: auto; padding-top: 40px; font-size: 20px; color: var(--mute); }
.cover .fan { position: absolute; top: 170px; ${l === 'ar' ? 'left' : 'right'}: 70px; width: 600px; height: 760px; }
.cover .fan img { position: absolute; width: 300px; border-radius: 22px; box-shadow: 0 40px 80px -20px rgba(0,0,0,.8); }
.glow { position: absolute; inset: -20% ${l === 'ar' ? 'auto auto -20%' : '-20% auto auto'}; width: 1100px; height: 1100px; border-radius: 50%; background: radial-gradient(closest-side, rgba(212,255,63,.10), transparent 70%); pointer-events: none; }
.about-text { font-size: ${l === 'ar' ? '50px' : '54px'}; line-height: ${l === 'ar' ? '1.55' : '1.2'}; font-weight: 500; letter-spacing: ${l === 'ar' ? '0' : '-.02em'}; margin-top: 48px; max-width: 1600px; }
.facts { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); margin-top: 64px; }
.facts div { padding: 28px 0; }
.facts div + div { padding-inline-start: 32px; border-inline-start: 1px solid var(--line); }
.facts dt { font-size: 16px; color: var(--mute); letter-spacing: ${l === 'ar' ? '0' : '.14em'}; text-transform: uppercase; }
.facts dd { font-size: 28px; margin-top: 8px; font-weight: 500; }
.chips { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 28px; }
.chips span { padding: 10px 20px; border: 1px solid var(--line); border-radius: 99px; color: var(--mute); font-size: 18px; }
.rows { margin-top: 56px; border-top: 1px solid var(--line); }
.row { display: grid; grid-template-columns: 90px 1.1fr 1fr; gap: 32px; align-items: center; padding: 30px 0; border-bottom: 1px solid var(--line); }
.row .n { color: var(--mute); font-size: 18px; }
.row h3 { font-size: 52px; font-weight: 500; letter-spacing: ${l === 'ar' ? '0' : '-.03em'}; line-height: 1.1; }
.row p { color: var(--mute); font-size: 22px; line-height: 1.5; }
.brands { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: auto; border-top: 1px solid var(--line); }
.brands span { padding: 54px 0; font-size: 46px; font-weight: 600; letter-spacing: ${l === 'ar' ? '0' : '-.03em'}; border-bottom: 1px solid var(--line); }
.brands span { color: var(--mute); }
.brands span:nth-child(-n+2) { color: var(--fg); }
.head { display: flex; align-items: flex-end; gap: 28px; }
.head .n { color: var(--mute); font-size: 20px; padding-bottom: 14px; }
.works { display: flex; gap: 28px; margin-top: 48px; justify-content: ${'flex-start'}; align-items: flex-end; }
.work { display: flex; flex-direction: column; gap: 14px; }
.work .im { position: relative; border-radius: 18px; overflow: hidden; background: #151517; }
.work img { display: block; width: 100%; height: 100%; object-fit: cover; }
.work .t { font-size: 22px; font-weight: 500; line-height: 1.3; }
.work .s { font-size: 16px; color: var(--mute); margin-top: 2px; }
.badge { position: absolute; top: 14px; inset-inline-start: 14px; padding: 6px 12px; border-radius: 99px; background: rgba(11,11,12,.72); font-size: 14px; display: flex; gap: 8px; align-items: center; direction: ltr; }
.badge i { width: 0; height: 0; border-style: solid; border-width: 6px 0 6px 10px; border-color: transparent transparent transparent var(--accent); }
.note { margin-top: 26px; font-size: 18px; color: var(--mute); }
.note a { color: var(--fg); text-decoration: none; border-bottom: 1px solid var(--accent); }
.end { justify-content: center; }
.end .big { font-size: 200px; line-height: ${l === 'ar' ? '1.2' : '.92'}; font-weight: 600; letter-spacing: ${l === 'ar' ? '0' : '-.055em'}; }
.end .big span { display: block; color: var(--mute); }
.end .watch { margin-top: 64px; font-size: 26px; color: var(--mute); }
.qr { position: absolute; bottom: 110px; ${l === 'ar' ? 'left' : 'right'}: 110px; display: flex; flex-direction: column; align-items: center; gap: 18px; text-decoration: none; }
.qr__code { display: block; width: 300px; height: 300px; padding: 26px; border-radius: 28px; background: var(--fg); box-shadow: 0 0 0 1px var(--line), 0 30px 80px -20px rgba(212,255,63,.18); }
.qr__code svg { display: block; width: 100%; height: 100%; }
.qr__cap { font-size: 18px; color: var(--mute); }
.end .watch a { display: inline-block; margin-top: 10px; font-size: 44px; color: var(--fg); text-decoration: none; border-bottom: 3px solid var(--accent); padding-bottom: 4px; direction: ltr; }
`;

function workCard(w, l, wpx, hpx) {
  const m = media[w.media];
  const badge = m.kind === 'video' ? `<span class="badge"><i></i>${m.w > m.h ? '16:9' : '9:16'} · ${fmtDur(m.duration)}</span>` : '';
  return `<div class="work" style="width:${wpx}px"><div class="im" style="height:${hpx}px"><img src="${img(w)}" alt="">${badge}</div><div><p class="t">${esc(w.title[l] || w.title.en)}</p><p class="s">${esc(clientOf(w, l))}${w.year ? ` · ${w.year}` : ''}</p></div></div>`;
}

async function pages(l) {
  const siteLink = `${site.url}/${l === 'ar' ? 'ar/' : ''}`;
  const qr = await QRCode.toString(siteLink, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#0b0b0cff', light: '#00000000' } });
  const t = T[l];
  const name = site.name[l];
  const featured = works.filter((w) => w.featured && media[w.media]).sort((a, b) => (+a.featured || 9) - (+b.featured || 9));
  const list = [];
  let n = 0;
  const bot = () => `<div class="bot"><span>${esc(name)} — ${esc(site.title[l])}</span><span>${host}</span><span>${pad(++n)}</span></div>`;
  const top = (label) => `<div class="top"><span class="mark">${esc(site.first[l][0])}</span><span>${esc(label)}</span></div>`;

  // 1 cover
  const fan = featured.filter((w) => !light(w)).slice(0, 3).map((w, i) => `<img src="${img(w)}" style="height:${i === 1 ? 540 : 500}px;object-fit:cover;${l === 'ar' ? 'right' : 'left'}:${[0, 150, 300][i]}px;top:${[80, 0, 100][i]}px;transform:rotate(${[-6, 0, 6][i] * (l === 'ar' ? -1 : 1)}deg);z-index:${[1, 3, 2][i]}">`).join('');
  list.push(`<section class="p cover"><div class="glow"></div><div class="txt"><div class="top" style="justify-content:flex-start;gap:22px"><span class="mark">${esc(site.first[l][0])}</span><span>${t.portfolio} · ${new Date().getFullYear()}</span></div>
    <h1>${esc(site.first[l])}<span class="l2">${esc(site.last[l])}</span></h1>
    <p class="role">${esc(site.title[l])}</p><p class="roles">${site.roles[l].map(esc).join('  ·  ')}</p>
    <p class="url">${host}</p></div><div class="fan">${fan}</div></section>`);
  n++;

  // 2 about
  list.push(`<section class="p">${top(t.about)}<p class="about-text">${esc(site.about[l])}</p>
    <dl class="facts">${site.facts.map((f) => `<div><dt>${esc(f.k[l])}</dt><dd>${esc(f.v[l])}</dd></div>`).join('')}</dl>
    <p class="eyebrow" style="margin-top:40px">${t.toolkit}</p><div class="chips">${site.tools.map((x) => `<span>${esc(x)}</span>`).join('')}</div>${bot()}</section>`);

  // 3 what I lead
  list.push(`<section class="p">${top(t.portfolio)}<h2 style="margin-top:40px">${t.lead}</h2><div class="rows">${site.expertise.map((e, i) => `<div class="row"><span class="n">${pad(i + 1)}</span><h3>${esc(e[l])}</h3><p>${esc(e.d[l])}</p></div>`).join('')}</div>${bot()}</section>`);

  // 4 brands
  list.push(`<section class="p">${top(t.portfolio)}<h2 style="margin-top:40px">${t.brands}</h2><div class="brands">${site.clients.map((c) => `<span>${esc(nameOf(c, l))}</span>`).join('')}</div>${bot()}</section>`);

  // work pages per category
  site.categories.forEach((cat, ci) => {
    const items = works.filter((w) => w.category === cat.id && media[w.media]);
    if (!items.length) return;
    const allVideo = items.every((w) => media[w.media].kind === 'video');
    const head = (k) => `<div class="head"><h2>${esc(cat[l])}<sup>${pad(items.length)}</sup></h2>${k ? `<span class="n" dir="ltr">${k}</span>` : ''}</div>`;
    const note = allVideo || items.some((w) => media[w.media].kind === 'video') ? `<p class="note">${t.watch} <a href="${site.url}/${l === 'ar' ? 'ar/' : ''}#work">${host}</a></p>` : '';
    if (!allVideo) {
      // images: 3 per page, large
      for (let i = 0; i < items.length; i += 3) {
        const chunk = items.slice(i, i + 3);
        const pageNo = items.length > 3 ? `${Math.floor(i / 3) + 1} / ${Math.ceil(items.length / 3)}` : '';
        list.push(`<section class="p">${top(`${pad(ci + 1)} — ${t.more}`)}<div style="margin-top:28px">${head(pageNo)}</div><div class="works">${chunk.map((w) => workCard(w, l, 496, 620)).join('')}</div>${bot()}</section>`);
      }
      return;
    }
    const portrait = items.filter((w) => media[w.media].h > media[w.media].w);
    const land = items.filter((w) => media[w.media].w >= media[w.media].h);
    if (!land.length) {
      const wpx = Math.floor((1744 - 28 * (items.length - 1)) / items.length);
      list.push(`<section class="p">${top(`${pad(ci + 1)} — ${t.more}`)}<div style="margin-top:28px">${head('')}</div><div class="works">${items.map((w) => workCard(w, l, wpx, Math.min(540, Math.round(wpx * 16 / 9)))).join('')}</div>${note}${bot()}</section>`);
    } else {
      const cards = [...portrait.map((w) => workCard(w, l, 300, 533)), ...land.map((w) => workCard(w, l, 660, 371))].join('');
      list.push(`<section class="p">${top(`${pad(ci + 1)} — ${t.more}`)}<div style="margin-top:28px">${head('')}</div><div class="works">${cards}</div>${note}${bot()}</section>`);
    }
  });

  // closing
  list.push(`<section class="p end"><div class="glow"></div><p class="eyebrow">${esc(name)} — ${esc(site.title[l])}</p><p class="big" style="margin-top:30px">${t.thanks[0]}<span>${t.thanks[1]}</span></p><p class="watch">${t.watch}<br><a href="${siteLink}">${host}</a></p><a class="qr" href="${siteLink}"><span class="qr__code">${qr}</span><span class="qr__cap">${t.scan}</span></a></section>`);
  return list.join('\n');
}

function ogCard(l) {
  const featured = works.filter((w) => w.featured && media[w.media] && !light(w)).sort((a, b) => (+a.featured || 9) - (+b.featured || 9)).slice(0, 3);
  const side = l === 'ar' ? 'left' : 'right';
  const covers = featured.map((w, i) => `<img src="${img(w)}" style="position:absolute;width:200px;height:356px;object-fit:cover;border-radius:18px;${side}:${[330, 170, 20][i] + 20}px;top:${[150, 125, 150][i]}px;transform:rotate(${[-6, 0, 6][i] * (l === 'ar' ? -1 : 1)}deg);z-index:${[1, 3, 2][i]};box-shadow:0 30px 60px -15px rgba(0,0,0,.8)">`).join('');
  return `<!doctype html><html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><base href="${pathToFileURL(PUB).href}/"><style>${css(l)}
  html { width: 1200px; height: 630px; overflow: hidden; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; contain: paint; }
  .og { position: absolute; inset: 0; padding: 64px 70px; display: flex; flex-direction: column; }
  .og h1 { font-size: ${l === 'ar' ? '100px' : '98px'}; margin-top: auto; }
  .og .role { font-size: 32px; margin-top: 22px; font-weight: 500; }
  .og .roles { font-size: 21px; color: var(--mute); margin-top: 10px; }
  .glow { width: 900px; height: 900px; }
  </style></head><body><div class="glow"></div>${covers}<div class="og"><span class="mark">${esc(site.first[l][0])}</span><h1>${esc(site.first[l])}<span class="l2">${esc(site.last[l])}</span></h1><p class="role">${esc(site.title[l])}</p><p class="roles">${site.roles[l].map(esc).join('  ·  ')}</p></div></body></html>`;
}

const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-print-')); // fresh, signed-out profile each run
const fresh = (p, t0) => { if (!fs.existsSync(p) || fs.statSync(p).mtimeMs < t0) throw new Error('not written: ' + p); };
const run = (args) => execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${PROFILE}`, '--virtual-time-budget=15000', ...args], { stdio: 'pipe' });

for (const l of ['en', 'ar']) {
  const doc = `<!doctype html><html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><title>${esc(site.name[l])} — ${esc(T[l].portfolio)}</title><base href="${pathToFileURL(PUB).href}/"><style>${css(l)}</style></head><body>${await pages(l)}</body></html>`;
  const html = path.join(TMP, `pdf-${l}.html`);
  fs.writeFileSync(html, doc);
  const out = path.join(PUB, `Bilal-Abusalim-Portfolio-${l.toUpperCase()}.pdf`);
  const t0 = Date.now() - 1000;
  run(['--no-pdf-header-footer', `--print-to-pdf=${out}`, pathToFileURL(html).href]);
  fresh(out, t0);
  const og = path.join(TMP, `og-${l}.html`);
  fs.writeFileSync(og, ogCard(l));
  const png = path.join(TMP, `og-${l}.png`);
  run([`--screenshot=${png}`, '--window-size=1200,630', '--force-device-scale-factor=1', pathToFileURL(og).href]);
  fresh(png, t0);
  await sharp(png).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(PUB, `og-${l}.jpg`));
  console.log(`✓ ${l}: ${path.basename(out)} (${(fs.statSync(out).size / 1048576).toFixed(1)} MB) + og-${l}.jpg`);
}
