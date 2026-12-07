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
      const u = site.url.replace(/\/$/, '');
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *
Allow: /
Sitemap: ${u}/sitemap.xml
` });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${u}/</loc></url><url><loc>${u}/ar/</loc></url></urlset>
` });
    },
    writeBundle(opts, bundle) {
      const css = Object.values(bundle).filter((f) => f.fileName.endsWith('.css'));
      for (const f of Object.values(bundle)) {
        if (!f.fileName.endsWith('.html')) continue;
        const P = f.fileName.includes('/') ? '../' : '';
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
      const P = lang === 'ar' ? '../' : '';
      const r = await load();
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
    rollupOptions: { input: { main: resolve('index.html'), ar: resolve('ar/index.html') } },
  },
});
