import rss from '@astrojs/rss';
import { SITE } from '../site.config.mjs';
import { ARTICLES } from '../data/stage-more.mjs';
import { blogList } from '../lib/blog.mjs';
export async function GET(context) {
  return rss({ title: SITE.name, description: 'Law firm marketing that compounds. Articles and notes from JurisBranded.', site: context.site,
    items: [...(await blogList()).map((p) => ({ title: p.title, description: p.description, pubDate: p.date, link: p.href, categories: p.tag ? [p.tag] : [] })),
      ...ARTICLES.map((a) => ({ title: a.title, description: a.dek, link: `/insights/${a.slug}/` }))] });
}
