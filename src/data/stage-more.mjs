// STAGE site data, part two: practice detail, layer examples, how it works, the full FAQ,
// the history line and the first Insights articles. Written in the JurisBranded voice:
// second person, plain, steady, no hype, no invented numbers.

export const CONTACT = { phone: '(727) 607-0123', tel: '+17276070123', email: 'support@jurisbranded.com', hello: 'hello@jurisbranded.com', city: 'St. Petersburg, Florida' };
// Social profiles for the ribbon and drawer. Empty url = link pending (shown, marked pending).
export const SOCIAL = [
  { name: 'LinkedIn', url: '', d: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z' },
  { name: 'Facebook', url: '', d: 'M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.6 2.1 15.5 2 14.3 2 11.7 2 10 3.6 10 6.4v2.1H7.3v3.7H10V22h4v-9.8h2.8l.4-3.7z' },
  { name: 'Instagram', url: '', d: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 3.8c2.7 0 3 0 4 .06 2.7.12 4 1.4 4.1 4.1.05 1 .06 1.3.06 4s0 3-.06 4c-.12 2.7-1.4 4-4.1 4.1-1 .05-1.3.06-4 .06s-3 0-4-.06c-2.7-.12-4-1.4-4.1-4.1C3.8 15 3.8 14.7 3.8 12s0-3 .06-4C4 5.3 5.3 4 8 3.9c1-.05 1.3-.06 4-.06z' },
  { name: 'YouTube', url: '', d: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z' },
  { name: 'TikTok', url: '', d: 'M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.27 0 .53.04.78.12V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z' },
];

// What a typical month looks like in each layer. Illustrative, not a client claim.
export const LAYER_EXAMPLE = {
  brand: 'In the first weeks we sit down with the partners, and with a few clients if you allow it. We ask why people choose the firm and why they stay. The answer becomes a short written voice guide, a refined look, and the script for the firm\'s film. Every page, post and email after that is held to it.',
  foundation: 'The new site is built on our servers while the old one keeps running. You review it page by page. On launch day nothing breaks: every old address points to its new home, so the search standing the firm has earned carries over.',
  visibility: 'Each month we check how the firm appears for the matters it wants more of, in the cities it serves, on Google, on maps and in AI answers. Where it is missing, we fix the cause: a thin page, an outdated profile, a directory listing with the wrong suite number.',
  authority: 'A partner mentions a ruling that changes how clients should handle a common problem. That week it becomes an article. The next month it is a short video and a segment of the podcast. By the end of the year it is a chapter in the firm\'s book.',
  reputation: 'After a matter closes well, the client gets a short, polite note that makes leaving a review easy. You see every new review the day it arrives. Once a month, the people who refer to you get a note worth opening.',
  intake: 'A visitor at 9 PM asks the site whether the firm handles a particular kind of matter. The conversation answers, gathers the basics your team needs, and books a call. By morning the inquiry is in your system with a summary, and the follow-up is already scheduled.',
  intelligence: 'Every Monday a short report arrives: what we published, where it went, how visibility moved, which conversations came in and from where. Once a quarter we sit down with the partners and decide where to aim next.',
};

// Per-practice detail: who looks, what they look for, and what we build first.
export const PRACTICE_DETAIL = {
  'creditors-rights': {
    who: 'Credit managers, collection directors, lenders, property managers and in-house counsel at national creditors.',
    look: [
      'Proof the firm covers every county they need, with attorneys who appear in those courts.',
      'Compliance they can trust, because a collection misstep becomes their problem too.',
      'Clear reporting, since they answer to their own leadership for every placed account.',
    ],
    asks: ['"Which firms handle commercial collections statewide in Florida?"', '"Judgment enforcement attorney near me"', '"Best creditors\' rights law firm for lenders"'],
    first: ['County and city coverage pages that show where the firm actually works', 'A compliance-first site, with disclosures reviewed before launch', 'A referral note for credit professionals that keeps the firm top of mind'],
  },
  'business-law': {
    who: 'Business owners, CFOs and general counsel, usually referred by a CPA, a banker or another attorney.',
    look: [
      'Attorneys who understand how a business runs, not only how a dispute is filed.',
      'Biographies and published work that show depth in their kind of deal or dispute.',
      'A firm sized to take their matter seriously and answer the phone.',
    ],
    asks: ['"Business litigation attorney in Tampa"', '"Who should I hire for a partnership dispute?"', '"Contract lawyer for a small company acquisition"'],
    first: ['Attorney pages that read like a reason to hire, not a résumé', 'Articles on the questions owners ask before they call', 'A referral rhythm with the CPAs and bankers who send work'],
  },
  'construction': {
    who: 'General contractors, subcontractors, owners, developers and sureties.',
    look: [
      'Counsel who speak the language of the job site: liens, payment, delay, change orders.',
      'Speed, because a lien deadline does not wait for a return call.',
      'Experience with their side of the contract.',
    ],
    asks: ['"Construction lien attorney in Florida"', '"How do I file a claim on a payment bond?"', '"Lawyer for a subcontractor payment dispute"'],
    first: ['Plain-English guides to the deadlines that cost contractors money', 'Practice pages for each role on the job: contractor, sub, owner, surety', 'A presence with the trade associations and bonding agents who refer'],
  },
  'oil-and-gas': {
    who: 'Operators, mineral and royalty owners, landowners and landmen.',
    look: [
      'A firm that knows the field, the leases and the regulators.',
      'Experience on their side of the table, operator or owner.',
      'Clear explanations of a complicated, technical body of law.',
    ],
    asks: ['"Mineral rights attorney"', '"Royalty underpayment lawyer"', '"How do I review an oil and gas lease?"'],
    first: ['Resource pages on leases, royalties and title that earn trust before the call', 'Visibility in the counties and basins where the firm practices', 'Content that landmen and owners forward to each other'],
  },
  'family-law': {
    who: 'People facing divorce, custody or support decisions, often referred by a therapist, a financial planner or a friend.',
    look: [
      'Someone calm and trustworthy on one of the hardest days of their year.',
      'Reviews from people who have been through it.',
      'Discretion. Many read for weeks before they reach out.',
    ],
    asks: ['"How do I choose a divorce lawyer?"', '"Custody attorney near me"', '"What does a divorce cost in Florida?"'],
    first: ['A site that reads as steady and private, with answers to the first questions', 'A review program that respects how personal the matter is', 'A discreet, low-pressure way to start the conversation'],
  },
  'community-associations': {
    who: 'Condominium and homeowners\' association boards and the managers who run them.',
    look: [
      'Counsel who understand how associations actually run, from budgets to board meetings.',
      'Fluency in the rules that keep changing, especially for Florida condominiums.',
      'Help boards can explain to their owners.',
    ],
    asks: ['"HOA attorney in Pinellas County"', '"What does a condo board need to do about milestone inspections?"', '"Community association collections lawyer"'],
    first: ['Board-ready explainers on the latest rule changes', 'A referral relationship with management companies', 'Pages for each service boards buy: governing documents, collections, disputes'],
  },
};

// How it works: the engagement, start to steady state.
export const HOW = [
  { head: 'Conversation', body: 'We talk about where the firm is, where it wants to be, and what is in the way. If we are not the right fit, we say so in the first call.' },
  { head: 'Assessment', body: 'We study your site, your visibility, your reviews and your market, and show you what we found. You keep it either way.' },
  { head: 'Proposal', body: 'One scope, one price, in writing. Every layer, and what each one includes for your firm.' },
  { head: 'Week 1: accounts', body: 'We set up or take over the logins, profiles and tools. We handle the passwords and create anything that is missing.' },
  { head: 'Weeks 2 to 4: the build', body: 'The brand work and the new site take shape on our servers while your current site keeps running. Publishing begins in week three.' },
  { head: 'Launch', body: 'You approve the site, and it goes live with every old address redirected. Nothing the firm has earned is lost.' },
  { head: 'Every week after', body: 'Every layer runs. The weekly report tells you what moved. Each quarter we sit down with the partners and choose where to aim next.' },
];

export const FAQ_FULL = [
  { group: 'Fit', items: [
    { q: 'Is JurisBranded an agency?', a: 'No. Agencies run campaigns that rise and fall. We are the Managed Brand Infrastructure System, the first of its kind for law firms. We build and run your firm\'s brand infrastructure, the brand, website, visibility, publishing, reputation, intake and reporting, as one system that gains value every week it runs.' },
    { q: 'What kind of firm is the right fit?', a: 'Established firms with a clear practice and a reputation worth building on, usually ten to fifty attorneys and mostly built on referrals. If what you need is a short campaign, we will tell you and point you somewhere better.' },
    { q: 'We already have a marketing person. Does this replace them?', a: 'No. Your marketing lead keeps the strategy, the voice and the relationship with the partners. We add the engine behind them.' },
  ] },
  { group: 'Scope and price', items: [
    { q: 'What does it cost?', a: 'One bundled price that covers every layer. Nothing is sold à la carte and there are no upsells. We are not the cheapest, and we say so up front.' },
    { q: 'Is ad spend included?', a: 'Our work running paid search is included. The money paid to Google or another platform for the ads themselves is yours, approved by you, and we only recommend it where it earns its keep.' },
    { q: 'Do we have to use every layer?', a: 'Every layer is included, and they work best together. We pace them to what your firm needs first, and we never leave a layer running that is not earning its place.' },
  ] },
  { group: 'The work', items: [
    { q: 'Who writes the articles?', a: 'We do, in your firm\'s voice. Your attorneys can review any piece before it goes out, and never start from a blank page.' },
    { q: 'Do we have to approve everything?', a: 'No. You always see what is coming a week, two weeks and a month ahead, and you can approve, edit or reject any piece we publish on your behalf. Most firms look when they want to, and the work keeps running in their voice. Anything that carries your license gets your explicit sign-off.' },
    { q: 'How do you handle bar advertising rules?', a: 'We check advertising rules, disclaimers and privacy notices before anything goes live, and we flag anything that needs your judgment. The final say on anything carrying your license is always yours.' },
    { q: 'Where does AI come in?', a: 'AI helps with research, first drafts, video and the conversation on your site. People decide, review and answer for every word that carries your name.' },
  ] },
  { group: 'Moving to us', items: [
    { q: 'How long until it is running?', a: 'Fully running in four weeks. Accounts in week one, the site in weeks two to four, publishing from week three.' },
    { q: 'Will we lose what our current site has earned?', a: 'No. We map every page of the old site to the new one before launch, so search standing, links and bookmarks carry over.' },
    { q: 'Who owns the website and the work?', a: 'Your firm\'s name, domain, content and accounts are yours. If you ever leave, you leave with them, and we help with the handoff.' },
  ] },
  { group: 'And the goat', items: [
    { q: 'Why is there a goat?', a: 'Because Thor\'s goat came back stronger every morning, and so does good infrastructure. Also, he looks great in pinstripes. His full story is on the About page.' },
  ] },
];

// The line from the first web editors to JurisBranded. Years left out until Jeff confirms them.
export const HISTORY = [
  { head: 'The first web editors', body: 'Jeff writes documentation for HotDog, one of the first visual web editors, when most businesses have no website at all.' },
  { head: 'Seventeen years at HSN', body: 'He runs the retail systems behind HSN, systems that had to work every hour of every day, and sits across the table from Google over the hsn.com product feed.' },
  { head: 'StudioHOF', body: 'The studio that builds sites, film and systems for clients, and the place the craft behind JurisBranded is kept.' },
  { head: 'Legal Brand Builders', body: 'Marketing for law firms, from websites to books, anthems, podcasts and compliance. Some of those relationships have lasted decades.' },
  { head: 'JurisBranded', body: 'All of it brought together as one managed system, on our own machinery. We gave it a name: the Managed Brand Infrastructure System.' },
];

// The first Insights articles.
export const ARTICLES = [
  {
    slug: 'when-a-client-asks-ai-for-a-lawyer', topic: 'AI answers',
    title: 'When a client asks ChatGPT for a lawyer, who does it name?',
    dek: 'How AI answers choose firms, and what makes yours one of them.',
    minutes: 5,
    body: [
      { p: ['More people now start with a question instead of a search. They ask ChatGPT, Gemini or Google\'s AI Overview who handles their kind of matter, and they get a short answer with a few names in it. If your firm is not one of those names, the conversation may be over before it began.'] },
      { h: 'AI answers are built from what already exists', p: [
        'These systems do not invent a list of firms. They assemble an answer from what they can read: your website, your profiles on maps and directories, reviews, news, articles that mention you, and the pages of other firms. A firm that is well described in many places is easy to name. A firm that is thinly described is easy to leave out.',
      ] },
      { h: 'What makes a firm easy to name', p: [
        'Clear facts. Your practice areas, the places you serve and the people who do the work, written plainly on your own site and repeated consistently everywhere else. If your address is different on three directories, you have given the machine a reason to hesitate.',
        'Real answers. Pages that answer the questions clients actually ask, in plain language, with specifics. An AI system looking for an answer to "how long does a construction lien last in Florida" will lean on the page that answers it directly.',
        'Independent confirmation. Reviews, bar profiles, articles, interviews and mentions on sites you do not control. These are how a system decides your own description of yourself is true.',
      ] },
      { h: 'What does not work', p: [
        'Tricks. Stuffing pages with phrases, buying links or publishing thin pages by the hundred tends to backfire, with search engines and with the people who read the result. The firms that appear consistently are the ones that are simply well documented.',
      ] },
      { h: 'Where to start', p: [
        'Ask the questions yourself. Open ChatGPT, Gemini and Google, and ask who handles your kind of matter in your city. Try not to take the answer personally. Note who is named and why. Then look at your own site and profiles and ask whether a stranger could tell, in thirty seconds, exactly what your firm does and where.',
        'This is the work our Visibility and Authority layers do every week. It is not a one-time fix, because the answers change as the web changes. It compounds, because every clear page and every confirmed fact makes the next answer easier to give.',
      ] },
    ],
  },
  {
    slug: 'the-referral-checks-you-out', topic: 'Referrals',
    title: 'The referral checks you out before they call.',
    dek: 'What a referred client looks for in the first ten minutes.',
    minutes: 4,
    body: [
      { p: ['Most established firms are built on referrals, and many partners assume that a referral does not need a website. The client has already been told who to call. But almost every referred client looks you up first. What they find decides whether they call you, and how that first conversation starts.'] },
      { h: 'They are checking, not shopping', p: [
        'A referred client is not comparing ten firms. They are confirming one. They want to know that the person they were told about is real, still practicing, focused on their kind of matter, and the kind of person they can trust. They are looking for reasons to keep going, and they will notice anything that gives them pause.',
      ] },
      { h: 'What they look at', p: [
        'The attorney\'s page. Usually the first click. A photograph, a plain account of what the attorney does and for whom, and some sign of depth: articles, talks, matters they can describe.',
        'Reviews. Even a warm referral reads them. A handful of thoughtful reviews from people in similar situations does more than a long list of awards.',
        'Whether the firm looks current. An outdated site, a broken page on a phone, or a news section that stopped three years ago reads as a firm that has slowed down, even when it has not. Nobody has ever been reassured by a "Copyright 2019" footer.',
        'How easy it is to start. A phone number they can tap, a short form, a way to ask a question at night. The referral has done the hard part. Do not make the last step difficult.',
      ] },
      { h: 'The referrer is watching too', p: [
        'The people who refer to you want to look good for having done it. When their client reports back that your firm was impressive from the first click, the next referral comes easier. A firm that looks the part makes every referral source more confident.',
      ] },
      { h: 'What to do about it', p: [
        'Read your own site as a referred client would, on a phone, in ten minutes. Then fix what you would want fixed if a colleague were sending you their own family. That is where our Foundation and Reputation layers begin.',
      ] },
    ],
  },
  {
    slug: 'a-report-you-can-read-aloud', topic: 'Reporting',
    title: 'A marketing report you can read aloud to the partners.',
    dek: 'What belongs in a weekly report, and what is just noise.',
    minutes: 4,
    body: [
      { p: ['Many firms receive a marketing report every month and very few partners read it. It is long, it is full of charts, and it rarely answers the question everyone is actually asking: is this working? A good report should be short enough to read aloud in a partners\' meeting and plain enough that nobody needs it explained.'] },
      { h: 'Three questions, every week', p: [
        'What was done. The articles published, the pages improved, the reviews answered, the profiles corrected. A list, in plain English, so the firm knows exactly what it paid for.',
        'Where it went. Which channels carried the work and who saw it. Not every number, only the ones that show the work reached the people it was meant for.',
        'What it did. Movement in visibility for the matters the firm wants, conversations started, and where they came from. Honest about what moved and what did not.',
      ] },
      { h: 'What to leave out', p: [
        'Numbers without context. A traffic figure means little without last month beside it. Vanity counts, such as impressions in the millions, tend to impress for a meeting and mean nothing to the practice.',
        'Jargon. If a report needs a glossary, it is not a report. It is homework. "Ranks on the first page for construction lien attorney in Tampa" is better than any acronym.',
      ] },
      { h: 'Why weekly', p: [
        'A weekly note keeps the work visible and small enough to read. Problems show up while they are still easy to fix, and the partners see the system working instead of being told about it once a quarter.',
        'Every JurisBranded client gets this report every week, as part of the Intelligence layer. It is the simplest way we know to keep ourselves honest.',
      ] },
    ],
  },
];
