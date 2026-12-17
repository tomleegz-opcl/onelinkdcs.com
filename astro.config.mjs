import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { localeDefs } from './src/i18n/locales.ts';
import { legacyRedirects } from './src/data/catalog.ts';
import { readSiteEnv } from './src/site-env.mjs';

const redirects = Object.fromEntries(
  localeDefs.flatMap((locale) =>
    Object.entries(legacyRedirects).map(([from, to]) => [
      `/${locale.path}/${from}/`,
      `/${locale.path}/${to}/`,
    ]),
  ),
);

const { siteUrl, basePath, isTestDeploy, allowIndexing } = readSiteEnv();

function prefixPublicCssUrls() {
  return {
    name: 'prefix-public-css-urls',
    enforce: 'pre',
    transform(code, id) {
      if (!basePath || !id.endsWith('.css')) return null;
      return code.replace(/url\(\s*(['"]?)(\/(?!\/)[^)'"]+)\1\s*\)/g, (_, quote, url) => {
        if (url === basePath || url.startsWith(`${basePath}/`)) return `url(${quote}${url}${quote})`;
        return `url(${quote}${basePath}${url}${quote})`;
      });
    },
  };
}

export default defineConfig({
  site: siteUrl,
  base: basePath || undefined,
  trailingSlash: 'always',
  output: 'static',
  redirects,
  compressHTML: true,
  vite: {
    plugins: [prefixPublicCssUrls()],
  },
  i18n: {
    defaultLocale: 'zh-hk',
    locales: localeDefs.map((locale) =>
      locale.codes.length === 1 && locale.codes[0] === locale.path
        ? locale.path
        : { path: locale.path, codes: [...locale.codes] },
    ),
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
      fallbackType: 'redirect',
    },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        const normalized = pathname.replace(/\/+$/, '') || '/';
        const root = basePath || '/';
        return (
          normalized !== '/' &&
          normalized !== root &&
          !pathname.includes('/404') &&
          !pathname.includes('/contact/thanks') &&
          !pathname.includes('/projects') &&
          !Object.keys(legacyRedirects).some((from) => pathname.includes(`/${from}`))
        );
      },
      serialize(item) {
        const { pathname } = new URL(item.url);
        const parts = pathname.split('/').filter(Boolean);
        const baseParts = basePath.split('/').filter(Boolean);
        const localeIndex = baseParts.length;
        if (!localeDefs.some((locale) => locale.path === parts[localeIndex])) return item;
        const rest = parts.slice(localeIndex + 1);
        const alternates = localeDefs.map((locale) => {
          const next = [...baseParts, locale.path, ...rest];
          return { lang: locale.hreflang, url: `${siteUrl}/${next.join('/')}/` };
        });
        const primary = alternates.find((link) => link.lang === 'zh-HK');
        item.links = primary ? [...alternates, { lang: 'x-default', url: primary.url }] : alternates;
        return item;
      },
    }),
    {
      name: 'deploy-files',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const outDir = dir instanceof URL ? fileURLToPath(dir) : String(dir);
          const robots = allowIndexing
            ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}${basePath}/sitemap-index.xml\n`
            : 'User-agent: *\nDisallow: /\n';
          await fs.writeFile(path.join(outDir, 'robots.txt'), robots);
          const sitemapIndex = path.join(outDir, 'sitemap-index.xml');
          await fs.copyFile(sitemapIndex, path.join(outDir, 'sitemap.xml'));
          const cnamePath = path.join(outDir, 'CNAME');
          if (isTestDeploy) await fs.rm(cnamePath, { force: true });
          else await fs.writeFile(cnamePath, 'www.onelinkdcs.com\n');
        },
      },
    },
  ],
});
