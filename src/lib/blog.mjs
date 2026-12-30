// One list for the blog index, the home of both kinds of post:
//   notes    src/content/blog/*.md        shown at /blog/<file name>/
//   articles src/data/posts/*.json        shown at /<slug>/ (see docs/NEW-POSTS.md)
import { getCollection } from 'astro:content';
import { allPosts } from './posts.mjs';
export async function blogList() {
  const notes = (await getCollection('blog', (p) => !p.data.draft)).map((p) => ({
    title: p.data.title, description: p.data.description, date: p.data.date, tag: p.data.tags[0] || '', href: `/blog/${p.id}/`, tz: 'UTC' }));
  const articles = allPosts().map((p) => ({ title: p.title, description: p.excerpt, date: p.date, tag: p.cat.label, href: p.href, tz: 'America/New_York' }));
  return [...notes, ...articles].sort((a, b) => +b.date - +a.date);
}
export const day = (d, timeZone = 'UTC') => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone });
