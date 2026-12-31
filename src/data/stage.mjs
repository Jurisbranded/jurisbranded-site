// STAGE site data (new arc: Managed Brand Infrastructure). One place for the menu, the seven layers,
// the practice areas and the shared FAQ, so every page reads from the same facts.
// Facts marked PENDING in page copy are waiting on Jeff; see the "Site Arc and Page Skeleton" doc.

import { LAYER_BENEFITS } from './layer-benefits.mjs';

export const NAV = [
  { label: 'The Infrastructure', href: '/infrastructure/', children: 'layers' },
  { label: 'Services', href: '/services/', children: 'services' },
  { label: 'Who we serve', href: '/who-we-serve/', children: 'practices' },
  { label: 'Results', href: '/results/' },
  { label: 'Tools', href: '/tools/', children: [
    { label: 'Ethos assessment', href: '/tools/ethos-assessment/' },
    { label: 'Five-week content plan', href: '/tools/content-plan/' },
    { label: 'Book a call', href: '/tools/book-a-call/' },
    { label: 'All tools', href: '/tools/' },
  ] },
  { label: 'Resources', href: '/blog/', children: [
    { label: 'The blog', href: '/blog/' },
    { label: 'Insights', href: '/insights/' },
    { label: 'The seven firm voices', href: '/chrysalis/profiles/' },
  ] },
  { label: 'About', href: '/about/', children: [
    { label: 'Our story', href: '/about/' },
    { label: 'The founder', href: '/about/founder/' },
    { label: 'Tanngrisnir\'s story', href: '/about/tanngrisnir/' },
    { label: 'How we work', href: '/about/#code' },
    { label: 'Questions', href: '/faq/' },
  ] },
];

export const LAYERS = [
  {
    slug: 'brand', title: 'Brand', capsH: 'Your brand, built and kept. Your say on all of it.', does: 'Attracts the clients who help the firm evolve.',
    lead: 'Without a brand, a firm takes whatever comes over the transom and works with whoever happens to call. With one, the firm is presented so clearly that the right clients find it, choose it, and send others like them. You know you want that. Nobody taught you how to build it. That part is ours.',
    win: {
      h: 'Lawyers keep lawyering. The brand stays crisp.',
      lead: 'Defining and deploying a brand strategy is hard, and it is not what law school prepared anyone for. Our process makes it easy and fast, without pulling a single attorney off a matter.',
      items: [
        { h: 'The right clients, not just more of them', p: 'The firm is presented to attract the matters and the people that move it where it wants to go.' },
        { h: 'One clear answer to “Why you?”', p: 'Every attorney, every page and every post gives the same answer, so a referral hears what it was promised.' },
        { h: 'Live in weeks, not quarters', p: 'It starts with an online assessment, not a retreat. Publishing begins in week three.' },
        { h: 'Trust that holds up', p: 'Google treats legal advice as “Your Money or Your Life” content and holds it to a higher standard of trust. A crisp, consistent brand is where that trust starts.' },
      ],
    },
    caps: [
      { name: 'Positioning', we: 'Define what sets the firm apart, from the assessment data and your market.', you: 'Take the assessment. It runs online.' },
      { name: 'Firm and attorney identity', we: 'Present the firm and each attorney so they read as one firm with one promise.', you: 'Approve the direction.' },
      { name: 'Voice and messaging', we: 'Write the firm\'s voice down, so every page, post and email sounds like you on your best day.', you: 'Nothing, unless something doesn\'t sound like you.' },
      { name: 'Visual identity', we: 'Refine or create the logo, colors, type and photography that carry the reputation.', you: 'Approve the design.' },
      { name: 'Video and the signature film', we: 'Produce the firm\'s film and short videos from its work.', you: 'Approve the film. Short videos appear on your calendar ahead of time.' },
      { name: 'The firm\'s anthem', we: 'Compose a musical signature for the film, the podcast and events.', you: 'Listen, and tell us if it sounds like the firm.' },
    ],
    practice: {
      h: 'Your clients are asking questions. Is your brand answering them?',
      lead: 'Nine in ten people research their legal issue online before they contact an attorney. If your website and social media aren\'t talking about what they are asking, why would they choose you? Why would an AI recommend you? Why would search list you? Search and AI are too smart to recommend a firm blindly. They recommend the firm that answers.',
      src: { label: 'Martindale-Avvo, Understanding the Legal Consumer 2024', url: 'https://www.martindale-avvo.com/wp-content/uploads/2024/12/Legal-Consumer-Report-2024.pdf' },
      steps: [
        { h: 'We learn the firm\'s voice', p: 'An online brand and ethos assessment, and our time with the firm, show what it stands for and how it sounds. Everything after is written in that voice.' },
        { h: 'We find the questions', p: 'The questions asked by the clients who will evolve your firm, by matter and by city, become a 90-day topic plan.' },
        { h: 'We answer them everywhere', p: 'On your site, in search, in AI answers and in the feeds your clients read. Every answer carries the brand.' },
      ],
      proof: [
        { kind: 'calendar', only: 'blg', more: 'This is one part of the system. See the secret sauce.', h: 'This is a brand, answering.', p: 'One quarter for each of three real clients. Every square is an answer to something their clients are asking, in the firm\'s own voice.' },
        { kind: 'report', real: true, h: 'Every Monday, 7 AM', p: 'Where the brand showed up last week, and where it shows up next. A real recap, firm name pixelated.' },
        { kind: 'ethos', h: 'Try the assessment yourself', p: 'The same ethos assessment every client starts with.', cta: 'Take the assessment', href: '/tools/ethos-assessment/' },
      ],
    },
    feeds: 'Brand comes first because everything else carries it. The site expresses it, Authority speaks in its voice, Reputation proves it.',
  },
  {
    slug: 'foundation', title: 'Foundation', does: 'Gives the reputation a home the firm owns.',
    lead: 'Everything else points here. A site that is fast on every phone, secure, compliant and kept current, so the first impression matches the reputation you have earned.',
    caps: [
      { name: 'Website', we: 'Design and build it in your firm\'s voice, and keep it current every week.', you: 'Approve the design and every page.' },
      { name: 'Edge hosting', we: 'Serve it from a global network, from the location nearest each visitor, so it stays fast and secure.', you: 'Nothing.' },
      { name: 'Landing pages', we: 'Build focused pages for a single matter, event or campaign.', you: 'Tell us what you want more of.' },
      { name: 'Conversion optimization', we: 'Watch where visitors hesitate and remove the friction.', you: 'Nothing.' },
      { name: 'Bar-rule and privacy compliance', we: 'Check advertising rules, disclaimers and privacy notices before anything goes live.', you: 'Final say on anything that carries your license.' },
    ],
    feeds: 'Every other layer sends people here. Visibility brings them, Authority keeps them reading, Follow-Through starts the conversation.',
  },
  {
    slug: 'visibility', title: 'Visibility', capsH: 'Found everywhere. Your approval on what carries your name.', does: 'Be found wherever your future clients look.',
    lead: 'You can\'t know where your future clients will come from, or where they\'ll check up on you. So JurisBranded puts your firm everywhere they might look.',
    caps: [
      { name: 'Search', we: 'Rank your firm\'s work, not only its website, for the matters you want, in the places you serve.', you: 'Tell us which matters matter most.' },
      { name: 'AI answers', we: 'Give ChatGPT, Gemini and Google\'s AI the facts to name your firm.', you: 'Nothing.' },
      { name: 'Social platforms', we: 'Keep the firm active on every platform your future clients use, not just the one you prefer.', you: 'Nothing required. Every post is on your calendar ahead of time.' },
      { name: 'Local presence', we: 'Keep every office current on maps and search.', you: 'Tell us when an office opens, moves or changes hours.' },
      { name: 'Mentions and directories', we: 'Get the firm named and linked on the sites clients and search engines trust, with the same details everywhere.', you: 'Nothing.' },
    ],
    feeds: 'Visibility brings people in. Authority gives search and AI something worth recommending, Reputation lets clients speak for you, and Follow-Through starts the conversation.',
  },
  {
    slug: 'authority', title: 'Authority', capsH: 'Your expertise, published weekly. Your approval on every piece.', does: 'Let them tell you.', ask: 'What does the internet say about your firm today?',
    lead: 'Larger matters look for firms that look ready for them. Authority is the body of work that proves it before anyone picks up the phone.',
    caps: [
      { name: 'Publishing', we: 'Research and write substantive articles every week, in your firm\'s voice.', you: 'See everything a week, two weeks and a month ahead. Approve, edit or reject any piece, or let it run.' },
      { name: 'Your firm\'s book', we: 'Turn the firm\'s knowledge into a professionally written book in its name.', you: 'A few conversations, and approval of the manuscript.' },
      { name: 'Podcasts', we: 'Produce a show that puts your attorneys\' expertise in people\'s ears.', you: 'Show up and talk about what you know.' },
      { name: 'Webinars', we: 'Plan, promote and run webinars for clients and referrers.', you: 'Present, if you like.' },
      { name: 'Press', we: 'Write and place releases when the firm has news worth telling.', you: 'Approve each release.' },
    ],
    feeds: 'Every piece feeds the rest: search ranks it, social carries it, email delivers it, the weekly report counts it.',
  },
  {
    slug: 'reputation', title: 'Reputation', capsH: "Your clients' words, put to work. Your say on what's shown.", does: 'Earned in the client experience.', ask: 'Who sends you your best work today?',
    lead: 'Authority is what strangers and algorithms believe about your expertise. Reputation is what the people who\'ve worked with you say.',
    caps: [
      { name: 'Law firm reviews', we: 'Request reviews at case closure, through your CRM where it allows. Help you respond to a negative review in your firm\'s own voice. Turn the best reviews into videos and posts.', you: 'Decide who to ask, and approve every response.' },
      { name: 'Social media', we: 'Keep every channel active with the firm\'s own work, shaped for each one.', you: 'Nothing required. Every post is on your calendar ahead of time to edit or stop.' },
      { name: 'Email to clients and referrers', we: 'Send a regular note that keeps the firm top of mind with the people who send you work.', you: 'Approve the first one. After that, each one is on your calendar ahead of time.' },
    ],
    feeds: 'Happy clients and referrers send people to Follow-Through ready to talk. Great reviews become content that Authority and Visibility carry further.',
  },
  {
    slug: 'follow-through', title: 'Follow-Through', capsH: 'Every inquiry answered. Your rules for how.', does: 'Turns interest into a conversation.',
    lead: 'The moment someone is ready, we make the firm easy to talk to, by chat, by voice, by phone or by form, whichever they prefer.',
    caps: [
      { name: 'The conversation', we: 'Put a chat and voice conversation on the site that answers questions and gathers what your team needs.', you: 'Tell us what a good first conversation covers.' },
      { name: 'Client relationship system', we: 'Keep every inquiry, client and referrer in one place.', you: 'Use it, or let us run it for you.' },
      { name: 'Follow-up automation', we: 'Follow up with every inquiry promptly and politely, so no one slips away.', you: 'Approve the messages once.' },
    ],
    feeds: 'Follow-Through is where the other layers pay off. Intelligence shows which layer each conversation came from.',
  },
  {
    slug: 'intelligence', title: 'Intelligence', capsH: "Every number, reported. Your direction on what's next.", does: 'Shows what\'s working, in plain English.',
    lead: 'Every week we show you what was done, where it went, and what it did. Plain enough to read aloud in a partners\' meeting.',
    caps: [
      { name: 'Market research', we: 'Study your market, your competitors and what your clients search for.', you: 'Nothing.' },
      { name: 'Analytics', we: 'Measure traffic, visibility and inquiries across every layer.', you: 'Nothing.' },
      { name: 'Weekly reporting', we: 'Send a plain report every week: what was published, where it went, how things moved.', you: 'Read it. Forward it to the partners if you like.' },
    ],
    feeds: 'Intelligence tells every other layer where to aim next.',
  },
];
for (const l of LAYERS) Object.assign(l, LAYER_BENEFITS[l.slug] || {});


export const PRACTICES = [
  { slug: 'creditors-rights', title: 'Creditors\' rights', lead: 'Creditors\' rights is our longest-running practice. One firm has been with us for thirty years.' },
  { slug: 'business-law', title: 'Business law', lead: 'Business owners and general counsel do their homework before they call. What they find shapes the first conversation.' },
  { slug: 'construction', title: 'Construction', lead: 'Contractors, owners and sureties look for counsel who already speak the language of the job site.' },
  { slug: 'oil-and-gas', title: 'Oil and gas', lead: 'Operators and landowners look for firms that know the field, the leases and the regulators.' },
  { slug: 'family-law', title: 'Family law', lead: 'Families look for someone they can trust on the hardest day of their year. They look long before they call.' },
  { slug: 'community-associations', title: 'Community associations', lead: 'Boards and managers look for counsel that understands how associations actually run.' },
];

export const FAQ = [
  { q: 'Is JurisBranded an agency?', a: 'No. Agencies run campaigns that rise and fall. We are the Managed Brand Infrastructure System, the first of its kind for law firms. We build and run your firm\'s brand infrastructure: the website, local presence, reviews, publishing and reporting, as one system that gains value every week it runs.' },
  { q: 'What does it cost?', a: 'One bundled price that covers everything. Nothing is sold à la carte and there are no upsells. We are not the cheapest, and we say so up front.' },
  { q: 'Who writes the articles?', a: 'We do, in your firm\'s voice. Your attorneys can review any piece before it goes out, and never start from a blank page.' },
  { q: 'Do we have to approve everything?', a: 'No. You always see what is coming a week, two weeks and a month ahead, and you can approve, edit or reject any piece. If you are busy, the work keeps running in your voice and to your standards. Anything that carries your license gets your explicit sign-off.' },
  { q: 'How long until it is running?', a: 'Fully running in four weeks. Accounts in week one, the site in weeks two to four, publishing from week three.' },
  { q: 'We already have a marketing team. Does this replace them?', a: 'No. Your marketing team keeps the strategy, the voice and the relationship with the partners. We add the engine behind them.' },
];

// Insights: topics planned until the first articles are published.
export const INSIGHTS = [
  { topic: 'AI answers', title: 'When a client asks ChatGPT for a lawyer, who does it name?', dek: 'How AI answers choose firms, and what makes yours one of them.' },
  { topic: 'Referrals', title: 'The referral checks you out before they call.', dek: 'What a referred client looks for in the first ten minutes.' },
  { topic: 'Reporting', title: 'A marketing report you can read aloud to the partners.', dek: 'What belongs in a weekly report, and what is just noise.' },
];

// The Code: how we work, in writing (adapted from the first build for the new arc).
export const CODE = [
  { head: 'We report in plain English.', body: 'Every week: what was done, where it went, and what it did. Written to be read aloud to the partners.' },
  { head: 'One price. Everything in it.', body: 'All seven layers. We will never call you with an upsell.' },
  { head: 'We are not the cheapest.', body: 'We are built to be the last firm you hire for this. Our longest client stayed twenty-seven years and left only to retire.' },
  { head: 'You always see it coming.', body: 'Every piece we publish on your behalf is on your calendar a week, two weeks and a month ahead. Approve it, edit it or reject it. Your name, your license, your call.' },
  { head: 'We own our machinery.', body: 'Our servers, our automation, our AI. When a platform changes the rules, you never notice.' },
  { head: 'We tell you when we are not the right fit.', body: 'If what you need is a campaign, we will say so, and point you somewhere better.' },
];
