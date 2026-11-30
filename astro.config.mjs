// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/** Serves `/go/*` rules from `public/_redirects` in `astro dev` and `astro preview`. */
function cloudflareRedirectsDevPlugin() {
  /** @param {import('vite').Connect.Server} middlewares */
  const applyRedirects = (middlewares) => {
    middlewares.use((req, res, next) => {
      const urlPath = req.url?.split('?')[0];
      if (!urlPath || !urlPath.startsWith('/go/')) {
        return next();
      }
      const redirectsFile = path.resolve(process.cwd(), 'public/_redirects');
      if (fs.existsSync(redirectsFile)) {
        const lines = fs.readFileSync(redirectsFile, 'utf-8').split(/\r?\n/);
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith('#')) continue;
          const parts = trimmed.split(/\s+/);
          if (parts.length >= 2 && parts[0] === urlPath) {
            const status = parts[2] ? Number(parts[2]) : 302;
            res.writeHead(status, { Location: parts[1] });
            res.end();
            return;
          }
        }
      }
      next();
    });
  };

  return {
    name: 'cloudflare-redirects-dev',
    configureServer(/** @type {import('vite').ViteDevServer} */ server) {
      applyRedirects(server.middlewares);
    },
    configurePreviewServer(/** @type {import('vite').PreviewServer} */ server) {
      applyRedirects(server.middlewares);
    },
  };
}

export default defineConfig({
  site: 'https://realtotpgenerator.com',
  vite: {
    plugins: [tailwindcss(), cloudflareRedirectsDevPlugin()],
  },
  integrations: [
    sitemap({
      filter: (page) => {
        // Exclude root redirect
        if (page === 'https://realtotpgenerator.com/' || page === 'https://realtotpgenerator.com') {
          return false;
        }
        // Exclude error pages
        if (page.includes('/404') || page.includes('/500')) {
          return false;
        }
        // Exclude non-English legal/contact pages
        const legalContactPaths = ['/privacy/', '/terms/', '/contact/', '/disclaimer/'];
        if (
          legalContactPaths.some((path) => page.endsWith(path)) &&
          !page.startsWith('https://realtotpgenerator.com/en/')
        ) {
          return false;
        }
        return true;
      },
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
          ja: 'ja',
          fr: 'fr',
          de: 'de',
          pt: 'pt',
          ko: 'ko',
          it: 'it',
          'zh-cn': 'zh-cn',
          'zh-tw': 'zh-tw',
          ar: 'ar',
          nl: 'nl',
          tr: 'tr',
          pl: 'pl',
          ru: 'ru',
          id: 'id',
          vi: 'vi',
          th: 'th',
          hi: 'hi',
          sv: 'sv',
          da: 'da',
          no: 'no',
          cs: 'cs',
          uk: 'uk',
          ro: 'ro',
        },
      },
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      serialize(item) {
        const trustAndLegalPaths = ['/about', '/contact', '/disclaimer', '/privacy', '/terms'];
        if (item.url === 'https://realtotpgenerator.com/en/') {
          item.priority = 1.0;
          item.changefreq = 'daily';
        } else if (item.url.includes('/en/blog/')) {
          item.priority = 0.8;
          item.changefreq = 'weekly';
        } else if (item.url.endsWith('/blog/')) {
          item.priority = 0.7;
          item.changefreq = 'weekly';
        } else if (trustAndLegalPaths.some((path) => item.url.includes(path))) {
          item.priority = 0.5;
          item.changefreq = 'monthly';
        } else {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        }
        return item;
      },
    }),
  ],
});
