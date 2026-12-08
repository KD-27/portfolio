// Fills each built page's empty <div id="root"></div> with the page as it looks once React has
// rendered it, so readers that don't run JavaScript (Bing, AI assistants, link fetchers, people
// with scripts off) still get the projects, papers and experience as plain HTML.
//
// Runs last in `npm run build`, after prerender.mjs has written every page's index.html.
// It serves dist/ locally, opens each page in headless Chrome, and copies the rendered
// contents of #root back into that page's file. In the browser nothing changes: main.tsx
// still renders the app with createRoot, which replaces the copy.
//
//   node scripts/snapshot.mjs           all pages in dist/ (main site and /robotics/)
//
// Chrome is found in the usual install folders, or set CHROME_PATH.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const EMPTY_ROOT = '<div id="root"></div>';
const PARALLEL = 4;

const chrome = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('snapshot: Chrome not found; set CHROME_PATH');

/** Every page's index.html under dist/, as [file, url path] */
const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) walk(file);
    else if (name === 'index.html') pages.push([file, `/${relative(dist, dir).split(sep).join('/')}/`.replace(/\/+/g, '/')]);
  }
};
walk(dist);

// A plain static server for dist/, laid out the way GitHub Pages serves it
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.pdf': 'application/pdf' };
const server = createServer((req, res) => {
  let file = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!file.startsWith(dist) || !existsSync(file)) {
    res.writeHead(404, { 'content-type': 'text/html' }).end(readFileSync(join(dist, '404.html')));
    return;
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

/** The page's DOM after scripts have run (virtual time lets animations and fonts settle) */
const renderPage = (url) =>
  new Promise((resolve, reject) => {
    const profile = mkdtempSync(join(tmpdir(), 'snapshot-'));
    const args = ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--mute-audio', `--user-data-dir=${profile}`, '--window-size=1280,900', '--virtual-time-budget=8000', '--dump-dom', url];
    const proc = spawn(chrome, args, { stdio: ['ignore', 'pipe', 'ignore'] });
    let out = '';
    proc.stdout.on('data', (d) => (out += d));
    proc.on('error', reject);
    proc.on('close', (code) => {
      rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
      code === 0 ? resolve(out) : reject(new Error(`snapshot: Chrome exited with ${code} on ${url}`));
    });
  });

/** The rendered contents of #root; fails if anything else was added to <body> */
const rootContent = (dom, url) => {
  const start = dom.indexOf('<div id="root">');
  const end = dom.lastIndexOf('</body>');
  if (start < 0 || end < 0) throw new Error(`snapshot: no #root in ${url}`);
  const inner = dom.slice(start + '<div id="root">'.length, end).trimEnd();
  if (!inner.endsWith('</div>')) throw new Error(`snapshot: unexpected content after #root in ${url}`);
  const html = inner.slice(0, -'</div>'.length);
  if (html.length < 500) throw new Error(`snapshot: ${url} rendered almost nothing (${html.length} chars)`);
  return html;
};

let done = 0;
const queue = [...pages];
const work = async () => {
  for (let page; (page = queue.shift()); ) {
    const [file, path] = page;
    const html = readFileSync(file, 'utf8');
    if (!html.includes(EMPTY_ROOT)) throw new Error(`snapshot: ${path} has no empty #root (already snapshotted?)`);
    const content = rootContent(await renderPage(origin + path), path);
    writeFileSync(file, html.replace(EMPTY_ROOT, () => `<div id="root">${content}</div>`));
    done++;
  }
};
try {
  await Promise.all(Array.from({ length: PARALLEL }, work));
} finally {
  server.close();
}
console.log(`snapshot: ${done} pages filled with their rendered content`);
