import rss from '@astrojs/rss';
import { SITE } from '../site.config.mjs';
import { ARTICLES } from '../data/stage-more.mjs';
import { getCollection } from 'astro:content';
export async function GET(context) {
  const posts = (await getCollection('blog', p => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({ title: SITE.name, description: 'Law firm marketing that compounds. Articles and notes from JurisBranded.', site: context.site,
    items: [...posts.map(p => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}/` })),
      ...ARTICLES.map(a => ({ title: a.title, description: a.dek, link: `/insights/${a.slug}/` }))] });
}
