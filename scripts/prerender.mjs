// Writes an index.html for every page of a finished build (see src/utils/routes.ts), so each
// article and project has a real URL with its own <title>, description, canonical link and
// link-preview tags. Also writes 404.html (so unknown paths still load the app) and, for the
// main build, sitemap.xml.
//
//   node scripts/prerender.mjs            -> dist/            (main site)
//   node scripts/prerender.mjs industry   -> dist/robotics/   (job site; its pages point
//                                            search engines at the main site's copy)
import { createServer, loadEnv } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const mode = process.argv[2] === 'industry' ? 'industry' : 'production';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, mode === 'industry' ? 'dist/robotics' : 'dist');

const siteUrl = loadEnv(mode, root).VITE_SITE_URL; // this build's own address
const mainUrl = loadEnv('production', root).VITE_SITE_URL; // where search engines should list pages

// Load the site's own route and content code with this build's env (BASE_URL, audience)
const server = await createServer({ root, mode, logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' });
const { allRoutes, metaFor, pathFor } = await server.ssrLoadModule('/src/utils/routes.ts');
const base = server.config.base;
await server.close();

const template = readFileSync(join(outDir, 'index.html'), 'utf8');

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const absolute = (url, from) => new URL(url.startsWith(base) ? url.slice(base.length) : url, from).href;

/** Replaces the content of one existing tag; fails loudly if index.html no longer has it */
const setTag = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: index.html is missing ${pattern}`);
  return html.replace(pattern, (_, before, after) => `${before}${escape(value)}${after}`);
};

const pageHtml = (route, meta) => {
  const pagePath = pathFor(route).slice(base.length);
  const canonical = new URL(pagePath, mode === 'industry' && route.page !== 'home' ? mainUrl : siteUrl).href;
  let html = template;
  html = setTag(html, /(<title>)[^<]*(<\/title>)/, meta.title);
  html = setTag(html, /(<meta name="description" content=")[^"]*(")/, meta.description);
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, canonical);
  html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, canonical);
  html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, meta.title);
  html = setTag(html, /(<meta property="og:description" content=")[^"]*(")/, meta.description);
  html = setTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, meta.title);
  html = setTag(html, /(<meta name="twitter:description" content=")[^"]*(")/, meta.description);
  if (meta.image) {
    const image = absolute(meta.image, siteUrl);
    html = setTag(html, /(<meta property="og:image" content=")[^"]*(")/, image);
    html = setTag(html, /(<meta name="twitter:image" content=")[^"]*(")/, image);
    html = setTag(html, /(<meta property="og:image:alt" content=")[^"]*(")/, meta.imageAlt ?? meta.title);
    // The site card's size no longer applies to a cover image
    html = html.replace(/\s*<meta property="og:image:(width|height)" content="\d+" \/>/g, '');
  }
  return { pagePath, html };
};

const written = [];
for (const route of allRoutes()) {
  if (route.page === 'home') continue; // index.html already is the home page
  const meta = metaFor(route);
  if (!meta) throw new Error(`prerender: no page data for ${JSON.stringify(route)}`);
  const { pagePath, html } = pageHtml(route, meta);
  const file = join(outDir, pagePath, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  written.push(pagePath);
}

// GitHub Pages serves 404.html for any unknown path: load the app so it can show its own fallback
writeFileSync(join(outDir, '404.html'), template.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'));

if (mode === 'production') {
  const urls = allRoutes().map((r) => `  <url>\n    <loc>${new URL(pathFor(r).slice(base.length), mainUrl).href}</loc>\n  </url>`);
  writeFileSync(
    join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  );
}

console.log(`prerender (${mode}): ${written.length} pages + 404.html${mode === 'production' ? ' + sitemap.xml' : ''}`);
