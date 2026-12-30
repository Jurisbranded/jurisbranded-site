// Every blog post, newest first. One file per article: src/data/posts/<slug>.json (format: docs/NEW-POSTS.md).
// An article is built only when its status is 'publish' (or missing) and its date has come, New York time.
// Preview builds (SHOW_FUTURE=1, or any Cloudflare Pages branch other than main) also show pending and future ones, never trash.
import { CATEGORIES } from '../site.config.mjs';

const files = import.meta.glob('../data/posts/*.json', { eager: true, import: 'default' });
const TZ = 'America/New_York';
const RESERVED = ['blog', 'privacy-center', 'privacy', 'privacy-policy', 'data-deletion', 'media', 'js', 'api', '404', 'img',
  'about', 'chrysalis', 'faq', 'how-it-works', 'infrastructure', 'insights', 'results', 'services', 'talk', 'tools', 'who-we-serve',
  'new-client', 'catch-up-cgh', 'demo', 'assets', 'video', 'wp-content'];   // the last line still answers from the previous site
const wall = (d) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`;
};
// "2027-01-11T07:00:00" on a New York clock -> the real moment, daylight saving included
const siteDate = (local) => {
  const guess = new Date(`${local}Z`);
  return new Date(guess.getTime() * 2 - new Date(`${wall(guess)}Z`).getTime());
};
const previewBranch = process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== 'main';
const showFuture = Boolean(previewBranch) || ['1', 'true', 'yes'].includes(String(process.env.SHOW_FUTURE || '').toLowerCase());
const NOW = wall(new Date());

const isLive = (p) => {
  const status = String(p.status || 'publish').toLowerCase();
  if (status === 'trash') return false;
  return showFuture || (status === 'publish' && p.date <= NOW);
};
export const plain = (html = '') => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, '’').replace(/\s+/g, ' ').trim();

function read(p, file) {
  for (const k of ['slug', 'title', 'date', 'html', 'description']) if (!p[k]) throw new Error(`${file}: missing "${k}"`);
  if (!/^[a-z0-9-]+$/.test(p.slug) || RESERVED.includes(p.slug)) throw new Error(`${file}: bad slug "${p.slug}"`);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(p.date)) throw new Error(`${file}: date must be site time YYYY-MM-DDTHH:MM:SS, got ${p.date}`);
  const cat = CATEGORIES[(p.categories || [])[0]];
  if (!cat) throw new Error(`${file}: unknown category ${p.categories} (see CATEGORIES in src/site.config.mjs)`);
  const date = siteDate(p.date);
  const modified = siteDate(String(p.modified || p.date).slice(0, 19));
  return { slug: p.slug, href: `/${p.slug}/`, title: p.title, seoTitle: p.seoTitle || '', description: p.description, excerpt: p.excerpt || p.description,
    date, modified: modified < date ? date : modified, cat, featured: p.featured?.src ? p.featured : null,
    html: p.html.replace(/<!--[\s\S]*?-->/g, '').trim() };
}

export function allPosts() {
  const posts = Object.entries(files).filter(([, p]) => isLive(p)).map(([file, p]) => read(p, file));
  const seen = new Set();
  for (const { slug } of posts) { if (seen.has(slug)) throw new Error(`two posts use the address /${slug}/`); seen.add(slug); }
  return posts.sort((a, b) => b.date - a.date);
}
export const fmtDate = (d) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: TZ });

// Question and answer pairs from a visible "Frequently Asked Questions" section, for FAQPage markup.
export function faqOf(html) {
  const heads = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => ({ at: m.index, end: m.index + m[0].length, text: plain(m[1]) }));
  const i = heads.findIndex((h) => /frequently asked questions|\bfaqs?\b/i.test(h.text));
  if (i === -1) return [];
  return html.slice(heads[i].end, heads[i + 1]?.at).split(/<h3[^>]*>/i).slice(1).flatMap((part) => {
    const [q, a = ''] = part.split(/<\/h3>/i);
    return plain(q) && plain(a) ? [{ q: plain(q), a: plain(a) }] : [];
  });
}
