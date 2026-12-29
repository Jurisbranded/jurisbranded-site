import rss from '@astrojs/rss';
import { SITE } from '../site.config.mjs';
import { allPosts } from '../lib/posts.mjs';
export function GET(context) {
  return rss({ title: SITE.name, description: SITE.tagline, site: context.site,
    items: allPosts().map((p) => ({ title: p.title, pubDate: p.date, link: p.href, description: p.description, categories: [p.cat.label] })) });
}
