// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Основний домен за замовчуванням. Для превʼю на GitHub Pages збірка отримує
// SITE_URL=https://<user>.github.io і BASE_PATH=/<repo> (див. .github/workflows/pages.yml).
const site = process.env.SITE_URL || 'https://expertclinic.com.ua';
const base = (process.env.BASE_PATH || '/').replace(/\/+$/, '') || '/';

/**
 * Якщо сайт лежить у підпапці, додає її до кореневих посилань у зібраних HTML
 * (href="/price" → href="/expertclinic/price"). Зображення й скрипти Astro
 * отримують префікс самостійно, їх не чіпаємо.
 */
function basePathLinks() {
  return {
    name: 'base-path-links',
    hooks: {
      /** @param {{ dir: URL }} opts */
      'astro:build:done': async ({ dir }) => {
        if (base === '/') return;
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
        const re = /(\s(?:href|src|action|poster)=")\/(?!\/)/g;
        for (const f of files) {
          const file = join(root, f);
          const html = await readFile(file, 'utf8');
          const out = html.replace(re, (m, attr, offset) => {
            const at = offset + attr.length; // позиція «/» у значенні атрибута
            const done = html.startsWith(base + '/', at) || html.startsWith(base + '"', at);
            return done ? m : `${attr}${base}/`;
          });
          if (out !== html) await writeFile(file, out);
        }
      },
    },
  };
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap(), basePathLinks()],
  image: { responsiveStyles: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
