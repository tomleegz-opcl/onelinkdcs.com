/**
 * Offline preview build. Does not change astro.config.mjs or `npm run build`.
 *
 * Output is dist-offline/. Every root-relative URL in HTML and CSS becomes a
 * relative path that names index.html, so the folder works from file://.
 * dist-offline/index.html is the Traditional Chinese home, not a script redirect.
 */
import { build } from 'astro';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(projectRoot, 'dist-offline');

await fs.rm(outDir, { recursive: true, force: true });

await build({
  root: projectRoot,
  outDir,
});

const htmlFiles = await walk(outDir, (file) => file.endsWith('.html'));
const originals = new Map();
for (const file of htmlFiles) {
  originals.set(file, await fs.readFile(file, 'utf8'));
}

const homeKey = path.join(outDir, 'zh-hk', 'index.html');
const homeHtml = originals.get(homeKey);
if (!homeHtml) throw new Error('Missing zh-hk/index.html in the offline build.');

for (const file of htmlFiles) {
  const source = path.basename(file) === 'index.html' && path.dirname(file) === outDir ? homeHtml : originals.get(file);
  await fs.writeFile(file, rewriteHtml(source, file, outDir));
}

const cssFiles = await walk(outDir, (file) => file.endsWith('.css'));
for (const file of cssFiles) {
  const css = await fs.readFile(file, 'utf8');
  await fs.writeFile(file, rewriteCss(css, file, outDir));
}

const rootHtml = await fs.readFile(path.join(outDir, 'index.html'), 'utf8');
if (rootHtml.includes("location.replace(") || rootHtml.includes('http-equiv="refresh"')) {
  throw new Error('Root index.html still depends on a redirect.');
}
if (!rootHtml.includes('zh-cn/index.html') || !rootHtml.includes('en/index.html')) {
  throw new Error('Root index.html is missing relative language links.');
}

console.log(`Offline build written to ${outDir}`);

function rewriteHtml(html, file, root) {
  const rewrite = (url) => relativize(file, root, url);
  let next = html.replace(
    /\b(href|src|poster)=(["'])(\/[^"']*)\2/g,
    (_, attr, quote, url) => `${attr}=${quote}${rewrite(url)}${quote}`,
  );
  next = next.replace(
    /content=(["'])0;url=(\/[^"']*)\1/g,
    (_, quote, url) => `content=${quote}0;url=${rewrite(url)}${quote}`,
  );
  next = next.replace(/location\.replace\((["'])\/[^"']*\1\)/g, '/* offline: no script redirect */');
  return next;
}

function rewriteCss(css, file, root) {
  return css.replace(/url\(\s*(['"]?)(\/[^)'"]+)\1\s*\)/g, (_, quote, url) => {
    const rel = relativize(file, root, url);
    return `url(${quote}${rel}${quote})`;
  });
}

function relativize(fromFile, root, url) {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  const hashAt = url.indexOf('#');
  const hash = hashAt >= 0 ? url.slice(hashAt) : '';
  let pathname = hashAt >= 0 ? url.slice(0, hashAt) : url;
  const queryAt = pathname.indexOf('?');
  const query = queryAt >= 0 ? pathname.slice(queryAt) : '';
  if (queryAt >= 0) pathname = pathname.slice(0, queryAt);
  if (pathname.endsWith('/')) pathname += 'index.html';
  else if (!path.posix.extname(pathname)) pathname = `${pathname}/index.html`;
  const target = path.join(root, pathname);
  let relative = path.relative(path.dirname(fromFile), target).split(path.sep).join('/');
  if (!relative.startsWith('.')) relative = `./${relative}`;
  return `${relative}${query}${hash}`;
}

async function walk(dir, test) {
  const found = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await walk(full, test)));
    else if (test(full)) found.push(full);
  }
  return found;
}
