/**
 * تفعيل الدومين الخاص — أمر واحد بعد ما تحط سجلات DNS عند المسجّل:
 *
 *   npm run domain -- blsalim.com            ← بيفحص DNS، بيغيّر الرابط، بيعمل PDF جديد، وبينشر
 *   npm run domain -- blsalim.com --https    ← بعد ما GitHub يطلّع الشهادة (دقائق لساعة): بيفعّل Enforce HTTPS
 *
 * الأمر الأول ما بيكمل إذا سجلات DNS لسا مش واصلة لـ GitHub، عشان الموقع الحالي ما ينكسر.
 * (--skip-dns بيتجاوز الفحص، استعمله بس إذا متأكد.)
 */
import fs from 'node:fs';
import path from 'node:path';
import dns from 'node:dns/promises';
import { execSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const REPO = 'blsalim/blsalim.github.io';
const GH_ENV = { ...process.env, GH_CONFIG_DIR: 'C:/Users/USER/tools/gh-personal' }; // personal account only
const GITHUB_IPS = ['185.199.108.153', '185.199.109.153', '185.199.110.153', '185.199.111.153'];

const args = process.argv.slice(2);
const domain = (args.find((a) => !a.startsWith('--')) || '').toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain) || domain.startsWith('www.')) {
  console.error('اكتب الدومين بدون www، مثلاً:  npm run domain -- blsalim.com');
  process.exit(1);
}
const run = (cmd, env) => { console.log('›', cmd); execSync(cmd, { cwd: ROOT, stdio: 'inherit', env: env || process.env }); };

if (args.includes('--https')) {
  run(`gh api -X PUT repos/${REPO}/pages -F https_enforced=true`, GH_ENV);
  console.log(`\n✓ HTTPS مفعّل: https://${domain}`);
  process.exit(0);
}

// 1) DNS must already point at GitHub Pages
if (!args.includes('--skip-dns')) {
  const a = await dns.resolve4(domain).catch(() => []);
  const www = await dns.resolveCname(`www.${domain}`).catch(() => []);
  const okA = a.length > 0 && a.every((ip) => GITHUB_IPS.includes(ip));
  const okW = www.some((h) => h.replace(/\.$/, '') === 'blsalim.github.io');
  console.log(`A @   : ${a.join(', ') || '—'}  ${okA ? '✓' : '✗'}`);
  console.log(`www   : ${www.join(', ') || '—'}  ${okW ? '✓' : '(اختياري، بس منصوح فيه)'}`);
  if (!okA) {
    console.error('\nسجلات A لسا مش واصلة لـ GitHub. استنى شوي (أحياناً لساعة) وجرّب كمان مرة. الموقع الحالي ما تغيّر.');
    process.exit(1);
  }
}

// 2) site url → new domain (OG, canonical, sitemap, PDF QR all follow it; deploy writes the CNAME file)
const sitePath = path.join(ROOT, 'src/content/site.js');
const before = fs.readFileSync(sitePath, 'utf8');
const after = before.replace(/url: '[^']*'/, () => `url: 'https://${domain}'`);
if (after === before && !before.includes(`url: 'https://${domain}'`)) { console.error('ما لقيت سطر url بملف site.js'); process.exit(1); }
fs.writeFileSync(sitePath, after);

// 3) PDFs + share cards with the new address, then publish
run('npm run print');
run('npm run deploy');
run(`gh api -X PUT repos/${REPO}/pages -f cname=${domain}`, GH_ENV);
run('git add src/content/site.js public');
run(`git commit -m "Custom domain: ${domain}"`);
run('git push origin main', GH_ENV);

console.log(`
✓ الموقع صار على https://${domain} (والرابط القديم blsalim.github.io بيحوّل لحاله).
الخطوة الأخيرة بعد شوي (لما GitHub يطلّع شهادة HTTPS):  npm run domain -- ${domain} --https`);
