/**
 * Media pipeline — run:  npm run media
 *
 * Put original files in  raw/  (any name, no spaces):
 *   - images: .png .jpg .jpeg .webp .tif
 *   - videos: .mp4 .mov .m4v .webm
 *   - optional custom video cover: <video-name>-poster.jpg  (otherwise a frame is taken automatically)
 *
 * Output goes to public/media/<name>/ (modern AVIF/WebP images, fast-start MP4s,
 * a light 4-second preview loop for every video) and src/content/media.json
 * (sizes, colours, durations) which the site reads automatically.
 * Already-processed files are skipped, so re-running is fast.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const RAW = path.join(ROOT, 'raw');
const PREVIEW_AT = { 'uj-graduation-film': [9.3, 4], 'longi-solis-event': [18.3, 4], 'magictech-opening': [0.3, 4], 'magictech-showroom-tour': [22, 4], 'teqani-free-10th': [0, 4], 'magictech-online-store': [0.3, 4], 'teqani-shared-subjects': [10.5, 4] };
const OUT = path.join(ROOT, 'public', 'media');
const DB = path.join(ROOT, 'src', 'content', 'media.json');
const IMG_W = [480, 960, 1600, 2400];
const POSTER_W = [480, 960];
const force = process.argv.includes('--force');

const db = fs.existsSync(DB) ? JSON.parse(fs.readFileSync(DB, 'utf8')) : {};
fs.mkdirSync(OUT, { recursive: true });

const ff = (args) => execFileSync(ffmpegPath, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: ['ignore', 'inherit', 'inherit'] });
function probe(file) {
  let txt = '';
  try { execFileSync(ffmpegPath, ['-hide_banner', '-i', file], { stdio: 'pipe' }); } catch (e) { txt = String(e.stderr); }
  const d = txt.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const v = txt.match(/Stream.*Video:.*?(\d{2,5})x(\d{2,5})/);
  const rot = /rotate\s*:\s*-?90|rotation of -?90/.test(txt);
  let [w, h] = v ? [+v[1], +v[2]] : [1920, 1080];
  if (rot) [w, h] = [h, w];
  const br = txt.match(/bitrate: (\d+) kb\/s/);
  const fr = txt.match(/([\d.]+) fps/);
  return { duration: d ? +d[1] * 3600 + +d[2] * 60 + +d[3] : 0, w, h, audio: /Stream.*Audio:/.test(txt), h264: /Video: h264/.test(txt), kbps: br ? +br[1] : 99999, fps: fr ? +fr[1] : 30 };
}
const hex = ({ r, g, b }) => '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');

async function responsive(input, dir, widths, base = '') {
  const meta = await sharp(input).metadata();
  const made = [];
  for (const w of widths) {
    if (w > meta.width && made.length) break;
    const ww = Math.min(w, meta.width);
    const pipe = sharp(input).resize({ width: ww, withoutEnlargement: true }).flatten({ background: '#111' });
    await pipe.clone().avif({ quality: 52, effort: 4 }).toFile(path.join(dir, `${base}${ww}.avif`));
    await pipe.clone().webp({ quality: 78 }).toFile(path.join(dir, `${base}${ww}.webp`));
    made.push(ww);
  }
  const { dominant } = await sharp(input).stats();
  return { w: meta.width, h: meta.height, widths: made, color: hex(dominant) };
}

const files = fs.readdirSync(RAW).filter((f) => !f.startsWith('.') && !/-poster\.(jpe?g|png|webp)$/i.test(f));
for (const f of files) {
  const ext = path.extname(f).toLowerCase();
  const slug = path.basename(f, path.extname(f)).toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  const src = path.join(RAW, f);
  const dir = path.join(OUT, slug);
  const stamp = fs.statSync(src).mtimeMs;
  if (!force && db[slug]?.stamp === stamp && fs.existsSync(dir)) continue;
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  console.log('→', f);

  if (['.png', '.jpg', '.jpeg', '.webp', '.tif', '.tiff'].includes(ext)) {
    const r = await responsive(src, dir, IMG_W);
    db[slug] = { kind: 'image', stamp, ...r };
    continue;
  }
  if (!['.mp4', '.mov', '.m4v', '.webm', '.mkv'].includes(ext)) { console.log('  skipped (unknown type)'); continue; }

  const p = probe(src);
  const vertical = p.h > p.w;
  const scale = (s) => (vertical ? `scale=${s}:-2` : `scale=-2:${s}`);
  const short = Math.min(p.w, p.h);
  // poster: custom file or a frame at 30%
  const custom = ['jpg', 'jpeg', 'png', 'webp'].map((e) => path.join(RAW, `${path.basename(f, path.extname(f))}-poster.${e}`)).find(fs.existsSync);
  const frame = path.join(dir, 'frame.png');
  if (custom) fs.copyFileSync(custom, frame);
  else ff(['-ss', String((p.duration * 0.3).toFixed(2)), '-i', src, '-frames:v', '1', frame]);
  const poster = await responsive(frame, dir, POSTER_W, 'poster-');
  fs.rmSync(frame);
  // 4s silent preview loop (hover / in-view autoplay)
  // per-video preview window [start, length] where the default (25%, 4s) misses the best moment
  const [start, len] = PREVIEW_AT[slug] || [Math.max(0, Math.min(p.duration * 0.25, p.duration - 4.5)), 4];
  ff(['-ss', start.toFixed(2), '-t', String(len), '-i', src, '-an', '-vf', `${scale(360)},fps=30`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(dir, 'preview.mp4')]);
  // full versions
  const audio = p.audio ? ['-c:a', 'aac', '-b:a', '128k'] : ['-an'];
  // 50/60 fps sources are halved to 25/30 fps: same look on the web, twice the bits per frame
  const fps = p.fps > 31 ? `,fps=${(p.fps / 2).toFixed(3)}` : '';
  const enc = (s, crf, max, name) => ff(['-i', src, '-vf', scale(s) + fps, '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', String(crf), '-maxrate', max, '-bufsize', String(parseInt(max) * 2) + 'k', '-pix_fmt', 'yuv420p', ...audio, '-movflags', '+faststart', path.join(dir, name)]);
  enc(Math.min(720, short), 24, '2500k', '720.mp4');
  const hd = short >= 1000;
  // 1080: keep the original stream untouched when it is already light H.264 (best quality, no re-encode)
  if (hd && p.h264 && short <= 1080 && p.kbps <= 8000) ff(['-i', src, '-map', '0:v:0', '-map', '0:a?', '-c', 'copy', '-movflags', '+faststart', path.join(dir, '1080.mp4')]);
  // keep every 1080 file under ~24 MB: cap the bitrate by duration (max 5 Mbps)
  else if (hd) enc(1080, 22, Math.max(2500, Math.min(5000, Math.floor((24 * 8192) / p.duration) - 200)) + 'k', '1080.mp4');
  db[slug] = { kind: 'video', stamp, w: p.w, h: p.h, duration: Math.round(p.duration), hd, poster: poster.widths, color: poster.color };
}
// drop entries whose raw file is gone
for (const k of Object.keys(db)) if (!files.some((f) => path.basename(f, path.extname(f)).toLowerCase().replace(/[^a-z0-9-]+/g, '-') === k)) delete db[k];
fs.mkdirSync(path.dirname(DB), { recursive: true });
fs.writeFileSync(DB, JSON.stringify(db, null, 2));
console.log('✓ media ready:', Object.keys(db).length, 'items');
