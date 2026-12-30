// EVERY per-site value lives here. jurisbranded.com (JurisBranded, CLID JB). Production site config.
export const SITE = {
  url: 'https://jurisbranded.com',
  domain: 'jurisbranded.com',
  name: 'JurisBranded',
  legalName: 'JurisBranded',
  tagline: 'Infrastructure compounds. Campaigns expire.',
  lang: 'en-US',
  logo: '',
  favicon: '/favicon.svg',
  ogImage: '/media/stage/jb-poster.jpg',
  contactPath: '/#inside',
  analyticsTags: [],           // none on the stage
  social: [],
  // Main menu. Anchors on the home page until the inner pages exist.
  nav: [
    { label: 'The secret', href: '/#secret' },
    { label: 'Where you get found', href: '/#find' },
    { label: 'Who we serve', href: '/#serve', children: [
      { label: 'Personal injury', href: '/#serve' },
      { label: "Creditors' rights & collections", href: '/#serve' },
      { label: 'Family law', href: '/#serve' },
      { label: 'Estate planning & probate', href: '/#serve' },
      { label: 'Criminal defense', href: '/#serve' },
      { label: 'Business & corporate', href: '/#serve' },
    ] },
    { label: 'The Code', href: '/#code' },
    { label: 'The founder', href: '/#founder' },
  ],
  cta: { label: 'Get the inside track', href: '/#inside' },
  // Cloudflare Turnstile: set a real sitekey before forms go live. The matching secret is TURNSTILE_SECRET on the Pages project.
  TURNSTILE_SITEKEY: '',
};
// Hand-mapped redirects (old URL -> new URL). Empty on a fresh stage.
// A target may carry an #anchor. /infrastructure/intake/ became Follow-Through at launch (2026-12-30).
export const PAGE_REDIRECTS = {
  '/infrastructure/intake/': '/infrastructure/follow-through/',
  '/privacy/': '/privacy-center/',
  '/privacy-policy/': '/privacy-center/privacy-policy/',
  '/data-deletion/': '/privacy-center/privacy-policy/#data-deletion',
};
// Pages of the previous site that people still have links to (prospect audits, client onboarding, a demo). They stay on the
// old server; the worker fetches them from there, so their addresses on jurisbranded.com keep working (tools/make-worker.mjs).
export const LEGACY = {
  origin: 'https://legacy.jurisbranded.com',
  paths: ['/wp-content/audits/*', '/new-client/*', '/catch-up-CGH/*', '/demo/*', '/assets/*', '/video/*', '/generated/*',
    '/js/chrysalis-*', '/juris-brain.php', '/momentum.html', '/favicon.ico', '/favicon-192.png', '/favicon-512.png', '/apple-touch-icon.png'],
};
export const SPLAT_REDIRECTS = [];
// Blog categories, in posting order: Mon / Wed / Fri, two-week cycle. The numbers and slugs match practice_areas (firm JB)
// and content_rotation in the n8n_jurisbranded database. Change one, change the other.
export const CATEGORIES = {
  301: { slug: 'ai-in-the-firm', label: 'AI in the Firm', blurb: 'How AI and automation fit inside an established law firm, from intake to the knowledge your partners carry.' },
  302: { slug: 'firm-identity', label: 'Firm Identity', blurb: 'Looking and sounding like the firm you have become: name, voice, design and the website people see after a referral.' },
  303: { slug: 'authorship', label: 'Authorship', blurb: 'The authored book, the bylined article and the foreword, and what a published name does for a firm over the years.' },
  304: { slug: 'ai-advances', label: 'AI Advances', blurb: 'What is new in AI, whether it matters to a law firm, and what can wait.' },
  305: { slug: 'next-stage', label: 'Next Stage', blurb: 'What a firm’s name has to carry next: succession, new practice groups, institutional clients and new markets.' },
  306: { slug: 'stage-and-sound', label: 'Stage & Sound', blurb: 'Presentations for the podium, firm anthems, signature video, podcasts and AI presenters.' },
};
