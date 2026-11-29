import rss from '@astrojs/rss';
import { SITE } from '../site.config.mjs';
import { ARTICLES } from '../data/stage-more.mjs';
export function GET(context) {
  return rss({ title: SITE.name, description: SITE.tagline, site: context.site,
    items: ARTICLES.map(a => ({ title: a.title, description: a.dek, link: `/insights/${a.slug}/` })) });
}
