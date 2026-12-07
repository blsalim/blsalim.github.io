/**
 * نشر الموقع مجاناً على GitHub Pages — شغّل:  npm run deploy
 * بيبني الموقع، وبيحط النسخة الجاهزة بفرع gh-pages، وبيرفعها.
 * بيرفع بس الملفات اللي تغيّرت، فالتحديثات سريعة.
 * إذا حطيت دومين خاص بـ site.js (url)، بيعمل ملف CNAME تلقائياً.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WT = path.join(ROOT, '.deploy');
const DIST = path.join(ROOT, 'dist');
const git = (args, cwd = ROOT) => execFileSync('git', args, { cwd, stdio: 'inherit' });
const quiet = (args) => execFileSync('git', args, { cwd: ROOT, stdio: 'pipe' }).toString().trim();

execFileSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'inherit', shell: true });

if (!fs.existsSync(path.join(WT, '.git'))) {
  let remote = false;
  try { quiet(['ls-remote', '--exit-code', '--heads', 'origin', 'gh-pages']); remote = true; } catch (e) {}
  if (remote) { git(['fetch', 'origin', 'gh-pages']); git(['worktree', 'add', '-B', 'gh-pages', WT, 'origin/gh-pages']); }
  else git(['worktree', 'add', '--orphan', '-b', 'gh-pages', WT]);
}

for (const f of fs.readdirSync(WT)) if (f !== '.git') fs.rmSync(path.join(WT, f), { recursive: true, force: true });
fs.cpSync(DIST, WT, { recursive: true });
fs.copyFileSync(path.join(WT, 'index.html'), path.join(WT, '404.html'));
const { site } = await import(pathToFileURL(path.join(ROOT, 'src/content/site.js')).href);
const host = new URL(site.url).hostname;
if (!host.endsWith('github.io')) fs.writeFileSync(path.join(WT, 'CNAME'), host + '\n');

git(['add', '-A'], WT);
try { git(['commit', '-m', 'Deploy site'], WT); } catch (e) { console.log('Nothing changed.'); }
git(['push', 'origin', 'gh-pages'], WT);
console.log(`\n✓ Published: ${site.url}`);
