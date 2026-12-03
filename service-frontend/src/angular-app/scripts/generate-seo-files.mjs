import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const outputDirectory = resolve(projectRoot, 'dist/angular-app');
const browserDirectory = resolve(outputDirectory, 'browser');
const siteUrl = new URL(
  process.env['SITE_URL'] ?? 'https://filippogelmetti.com',
);

if (siteUrl.protocol !== 'https:' || siteUrl.pathname !== '/') {
  throw new Error('SITE_URL must be an HTTPS origin without a path.');
}

const prerenderedRoutesPath = resolve(
  outputDirectory,
  'prerendered-routes.json',
);
const prerenderedRoutes = JSON.parse(
  await readFile(prerenderedRoutesPath, 'utf8'),
);

if (
  typeof prerenderedRoutes.routes !== 'object' ||
  prerenderedRoutes.routes === null ||
  Array.isArray(prerenderedRoutes.routes)
) {
  throw new Error(`No prerendered routes found in ${prerenderedRoutesPath}.`);
}

const routes = Object.keys(prerenderedRoutes.routes).filter(
  (route) => !route.includes(':'),
);

if (routes.length === 0) {
  throw new Error('Cannot generate a sitemap without prerendered routes.');
}

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const sitemapUrls = routes
  .map((route) => {
    const path = route === '/' ? '/' : `${route.replace(/\/+$/, '')}/`;
    return new URL(path, siteUrl).href;
  })
  .sort();

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
  '</urlset>',
  '',
].join('\n');

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${new URL('/sitemap.xml', siteUrl).href}`,
  '',
].join('\n');

await mkdir(browserDirectory, { recursive: true });
await Promise.all([
  writeFile(resolve(browserDirectory, 'sitemap.xml'), sitemap),
  writeFile(resolve(browserDirectory, 'robots.txt'), robots),
]);

console.log(`Generated sitemap.xml with ${sitemapUrls.length} routes.`);
