import { defineConfig } from 'vite';
import fs from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Renders src/content/* into the HTML at build time (and on every request in dev),
// so the site ships as fully static, SEO-friendly pages with almost no JS work at load.
function prerender() {
  let server;
  const load = () => (server ? server.ssrLoadModule('/src/render.js') : import(pathToFileURL(resolve('src/render.js')).href + '?t=' + Date.now()));
  return {
    name: 'prerender',
    configureServer(s) { server = s; },
    handleHotUpdate({ file, server: s }) {
      if (/src[\\/](content|render)/.test(file)) { s.moduleGraph.invalidateAll(); s.ws.send({ type: 'full-reload' }); }
    },
    async generateBundle() {
      // robots.txt + sitemap.xml always follow site.url
      const { site } = await import(pathToFileURL(resolve('src/content/site.js')).href + '?t=' + Date.now());
      const { cases } = await import(pathToFileURL(resolve('src/content/cases.js')).href + '?t=' + Date.now());
      const u = site.url.replace(/\/$/, '');
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *
Allow: /
Sitemap: ${u}/sitemap.xml
` });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${u}/</loc></url><url><loc>${u}/ar/</loc></url>${cases.map((c) => `<url><loc>${u}/work/${c.slug}/</loc></url><url><loc>${u}/ar/work/${c.slug}/</loc></url>`).join('')}</urlset>
` });
    },
    writeBundle(opts, bundle) {
      const css = Object.values(bundle).filter((f) => f.fileName.endsWith('.css'));
      for (const f of Object.values(bundle)) {
        if (!f.fileName.endsWith('.html')) continue;
        const P = '../'.repeat(f.fileName.split('/').length - 1);
        let html = fs.readFileSync(resolve(opts.dir, f.fileName), 'utf8');
        for (const c of css) {
          const tag = new RegExp(`<link rel="stylesheet"[^>]*${c.fileName.split('/').pop().replace(/[.]/g, '[.]')}[^>]*>`);
          const code = String(c.source).split('url(../').join(`url(${P}`);
          html = html.replace(tag, () => `<style>${code}</style>`);
        }
        fs.writeFileSync(resolve(opts.dir, f.fileName), html);
      }
    },
    async transformIndexHtml(html, ctx) {
      const lang = /[\\/]ar[\\/]/.test(ctx.filename) || ctx.path?.startsWith('/ar/') ? 'ar' : 'en';
      const file = (ctx.filename || '').replace(/\\/g, '/');
      const slug = (file.match(/\/work\/([a-z0-9-]+)\/index\.html$/) || ctx.path?.match(/\/work\/([a-z0-9-]+)\//) || [])[1];
      const P = '../'.repeat((lang === 'ar' ? 1 : 0) + (slug ? 2 : 0));
      const r = await load();
      if (slug) return html.replace('<!--head-->', r.renderCaseHead(lang, P, slug)).replace('<!--body-->', r.renderCaseBody(lang, P, slug));
      return html.replace('<!--head-->', r.renderHead(lang, P)).replace('<!--body-->', r.renderBody(lang, P));
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [prerender()],
  build: {
    target: 'es2020',
    cssMinify: true,
    assetsInlineLimit: 0,
    rollupOptions: { input: { main: resolve('index.html'), ar: resolve('ar/index.html'), ...Object.fromEntries(['longi', 'teqani'].flatMap((s) => [[`case-${s}`, resolve(`work/${s}/index.html`)], [`ar-case-${s}`, resolve(`ar/work/${s}/index.html`)]])) } },
  },
});
