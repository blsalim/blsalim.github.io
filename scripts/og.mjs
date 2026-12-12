/**
 * بيعمل صورة المعاينة (لما تبعت الرابط على واتساب/لينكدإن) وأيقونات الجوال.
 * شغّله بعد ما تغيّر الأعمال المميزة أو الاسم:  npm run og
 */
import sharp from 'sharp';
import fs from 'node:fs';
import { site } from '../src/content/site.js';
import { works } from '../src/content/works.js';

const media = JSON.parse(fs.readFileSync('src/content/media.json', 'utf8'));
const W = 1200, H = 630, BG = '#0b0b0c', LIME = '#d4ff3f';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// 3 featured covers on the right, slightly fanned
const light = (hex) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) / 255 > 0.85; };
const picks = works.filter((w) => w.featured && media[w.media] && !light(media[w.media].color)).sort((a, b) => (+a.featured || 9) - (+b.featured || 9)).slice(0, 3);
const cw = 200, ch = 356, r = 18;
const mask = Buffer.from(`<svg width="${cw}" height="${ch}"><rect width="${cw}" height="${ch}" rx="${r}" fill="#fff"/></svg>`);
const covers = await Promise.all(picks.map(async (w, i) => {
  const m = media[w.media];
  const src = m.kind === 'video' ? `public/media/${w.media}/poster-960.webp` : `public/media/${w.media}/960.webp`;
  const img = await sharp(src).resize(cw, ch, { fit: 'cover', position: 'top' }).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  const rot = [-6, 0, 6][i];
  const rotated = await sharp(img).rotate(rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const meta = await sharp(rotated).metadata();
  return { input: rotated, left: Math.round(605 + i * 170 - (meta.width - cw) / 2), top: Math.round(140 + [18, -10, 18][i] - (meta.height - ch) / 2) };
}));

const text = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="g" cx="80%" cy="10%" r="60%"><stop offset="0" stop-color="${LIME}" stop-opacity=".14"/><stop offset="1" stop-color="${LIME}" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="${BG}"/><rect width="${W}" height="${H}" fill="url(#g)"/>
  <circle cx="86" cy="92" r="26" fill="${LIME}"/><text x="86" y="102" text-anchor="middle" font-family="Segoe UI, Arial" font-weight="700" font-size="28" fill="${BG}">B</text>
  <text x="70" y="300" font-family="Segoe UI, Arial" font-weight="700" font-size="92" letter-spacing="-3" fill="#f2f0eb">${esc(site.first.en.toUpperCase())}</text>
  <text x="70" y="390" font-family="Segoe UI, Arial" font-weight="700" font-size="92" letter-spacing="-3" fill="${LIME}">${esc(site.last.en.toUpperCase())}</text>
  <text x="72" y="452" font-family="Segoe UI, Arial" font-size="30" fill="#f2f0eb">${esc(site.title.en)}</text>
  <text x="72" y="545" font-family="Segoe UI, Arial" font-size="22" fill="#8d8c91">${esc(site.roles.en.join('  ·  '))}</text>
</svg>`);

await sharp(text).composite(covers).jpeg({ quality: 86, mozjpeg: true }).toFile('public/og.jpg');

// home-screen icons
const svg = fs.readFileSync('public/favicon.svg');
for (const [name, s, pad] of [['apple-touch-icon.png', 180, 18], ['icon-192.png', 192, 20], ['icon-512.png', 512, 52]]) {
  const logo = await sharp(svg, { density: 800 }).resize(s - pad * 2).png().toBuffer();
  await sharp({ create: { width: s, height: s, channels: 4, background: BG } }).composite([{ input: logo, left: pad, top: pad }]).png().toFile(`public/${name}`);
}
fs.writeFileSync('public/manifest.webmanifest', JSON.stringify({
  name: site.name.en, short_name: site.first.en, start_url: './', scope: './', display: 'standalone',
  background_color: BG, theme_color: BG,
  icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }],
}, null, 2));
console.log('✓ og.jpg + icons + manifest');
