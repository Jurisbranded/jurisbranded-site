import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE, CATEGORIES } from './src/site.config.mjs';

// A blog category page stays out of the sitemap (and is noindex) until it has an article.
const used = new Set(fs.readdirSync('./src/data/posts').filter((f) => f.endsWith('.json'))
  .flatMap((f) => JSON.parse(fs.readFileSync(`./src/data/posts/${f}`, 'utf8')).categories || []).map(String));
const empty = Object.entries(CATEGORIES).filter(([id]) => !used.has(id)).map(([, c]) => `/blog/${c.slug}/`);

// Static output, NO adapter. Cloudflare Pages serves dist/ as plain files.
// No markdown plugins (Astro 7 trap). Same house settings as every StudioHOF Astro site.
export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => ![...empty, '/clients/'].includes(new URL(page).pathname) })],
});
