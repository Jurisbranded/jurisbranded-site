// Benefit-first copy for the layer pages (Jeff, 2026-12-02): WIIFM and YMYL up front, then proof, then the detail.
// Merged into LAYERS in stage.mjs. Stats are the same cited facts used on the home flip tiles.
const P = (h, p, kind, pending, extra = {}) => ({ h, p, kind, pending, ...extra });
export const LAYER_BENEFITS = {
  foundation: {
    src: { label: 'Martindale-Avvo, Understanding the Legal Consumer 2024', url: 'https://www.martindale-avvo.com/wp-content/uploads/2024/12/Legal-Consumer-Report-2024.pdf' },
    lead: 'A referred client will look you up before they call. 61% do, even with a friend\'s recommendation in hand. The site is where that referral is confirmed or lost, so we build it to confirm it: fast on every phone, secure, compliant, and current every week.',
    win: {
      h: 'A site that closes the gap between the referral and the call.',
      lead: 'You should never have to think about hosting, plugins, updates or bar rules. We own all of it, and the site keeps improving while you practice law.',
      items: [
        { h: 'It confirms what they were told', p: 'The referral promised a serious firm. The site proves it in the first few seconds.' },
        { h: 'Fast on every phone', p: 'Plenty of people will look you up on a phone. The site is built and hosted to load fast there.' },
        { h: 'Nothing to maintain', p: 'No plugins to update, no host to call, no developer to chase. It runs on a global edge network, looked after for you.' },
        { h: 'Trust Google can see', p: 'Legal advice is what Google calls “Your Money or Your Life” content. Clear authorship, credentials and compliance are what it looks for, so every page carries them.' },
      ],
    },
    practice: {
      h: 'See the difference, not the promise.',
      steps: [
        { h: 'Built beside your current site', p: 'The new site takes shape privately while the old one keeps running.' },
        { h: 'Reviewed page by page', p: 'Approve, edit or reject any page before launch.' },
        { h: 'Launched without losing ground', p: 'Every old address points to its new home, so the search standing the firm has earned carries over.' },
      ],
      proof: [
        P('Before and after, measured', 'One client\'s speed and quality scores from Google\'s own test, before and after. Name blurred.', 'report', 'Placeholder: Jeff to send a before-and-after speed report'),
        P('A launch checklist', 'Every redirect, disclaimer and privacy notice, checked before go-live.', 'ethos', 'Placeholder: Jeff to send a sample launch checklist'),
      ],
    },
  },
  visibility: {
    lead: 'You can\'t know where your future clients will come from, or where they\'ll check up on you. So JurisBranded puts your firm everywhere they might look: search, maps, AI answers, social platforms and the sites that talk about your work. The more places your firm appears, the more likely clients, AI and search engines find you.',
    bridge: {
      eyebrow: 'Social media bias',
      h: 'Look past your own favorite platform.',
      p: 'Many attorneys treat LinkedIn as the professional platform and skip the rest. Then an intellectual property referral arrives through Facebook. Your best clients don\'t share one platform, and they rarely match yours. Don\'t let your own social media bias blind you to where they are. JurisBranded puts your firm on all of them, so you never have to guess.',
    },
    win: {
      h: 'Two goals, one foundation.',
      lead: 'Every place your firm appears does two jobs at once. It puts you in front of the people looking, and it tells search engines and AI that your firm is worth recommending. Both lead into your marketing infrastructure, not just your website: articles, videos, profiles and posts, each one a door into the firm.',
      items: [
        { h: 'Found wherever they look', p: 'Search, maps, AI answers, LinkedIn, Facebook, YouTube and directories, so your firm is on the path each client actually takes.' },
        { h: 'Recommended more often', p: 'The more sites that mention and point to your firm, the more likely search and AI name you over another firm, all else being equal.' },
        { h: 'Confirmed when they check', p: 'A referred client who looks you up finds the same firm everywhere, in your own voice.' },
        { h: 'Every door leads in', p: 'Each post, profile and article leads to more of your work, so attention builds instead of bouncing.' },
      ],
    },
    practice: {
      h: 'Watch it move.',
      steps: [
        { h: 'A presence baseline', p: 'Where the firm appears today across search, maps, AI answers, social platforms and directories.' },
        { h: 'Fill every gap', p: 'Missing profiles, quiet channels and outdated listings, fixed and kept current.' },
        { h: 'Weekly movement', p: 'The weekly report shows where the firm gained ground, and where new conversations came from.' },
      ],
      proof: [
        P('One client\'s visibility, week over week', 'Rankings and map positions for the matters that client wants more of. Name blurred.', 'report', 'Placeholder: growth chart in progress'),
        P('Named first in an AI answer', 'Asked a complex question (missing leased equipment, 90 days behind, collection plus repossession), Google\'s AI answer lists a JurisBranded client first. Names blurred.', 'ethos', null, { img: { src: '/media/proof/ai-answer-collections.webp', w: 764, h: 780, alt: 'Google AI answer to a question about recovering missing leased construction equipment and collecting 90 days of overdue payments. A JurisBranded client is listed first, rated 5.0. Firm names blurred.' } }),
      ],
    },
  },
  authority: {
    story: {
      eyebrow: 'A Tale Of Two Phone Calls',
      h: 'Which call would you rather take?',
      lead: 'A client is referred to your firm for a matter you handle every day. The first thing they do is what you would do: look you up to check the referral. Then they call. Which call leads to the better engagement?',
      calls: [
        { label: 'Call one', q: 'I\'ve been recommended to you by Bob Smith, and I\'d like to know your qualifications for handling my matter.' },
        { label: 'Call two', q: 'I was referred to you by Bob Smith, and after looking you up, I have to say, they were right.' },
      ],
      close: 'The first caller is asking you to prove it. The second already believes it. Your law firm\'s Digital Authority, its online brand, is the difference, and it\'s built before the phone ever rings.',
    },
    bridge: {
      eyebrow: 'Where authority comes in',
      h: 'Make the authority they see the authority you\'ve earned.',
      p: 'You know you\'re the authority in your area for the matters you handle. You earned it through hard work and grit, and the people who know you know it. Online is different. When every competing firm claims to be the best, with \u201cover $100 million recovered\u201d or \u201c325 collective years,\u201d the claims cancel out, and authority is decided by a different arbiter: the algorithm behind search and AI answers. Its view of authority decides which firms are shown and which are buried, and it forms that view from what your firm publishes, who cites it and how people respond. JurisBranded builds your online brand so the authority the algorithm sees is the authority you\'ve earned. When the two match, potential clients arrive predisposed to know, like and trust you, and they tell you why they called.',
    },
    lead: 'Which would you prefer: telling your future clients your firm is the best, or having them believe it before they ever call? If you tell them, you have to prove it. If they tell you, they already believe it. Authority is how they come to tell you.',
    win: {
      h: 'Let the internet vouch for you.',
      lead: 'Your website describes your firm well. Someone approved it, and someone loved it. A good site is half the job. The other half is the question no one who built it asked: how will people come to trust your firm before they call? JurisBranded answers it every week.',
      items: [
        { h: 'They hear it before they call', p: 'By the first call, they\'ve read you, watched you or heard you: in search results, AI answers, YouTube, LinkedIn, Reddit or a publication that quoted you.' },
        { h: 'One idea, many forms', p: 'An article becomes a video, a podcast segment and, in time, a chapter of the firm\'s book.' },
        { h: 'Held to the YMYL standard', p: 'Google expects legal content to show real expertise. Every piece is researched, written in your voice, and yours to approve before it publishes.' },
        { h: 'Without writing a word', p: 'You approve, you don\'t write. Everything is on your calendar before it goes out.' },
      ],
    },
    practice: {
      h: 'This is what a quarter looks like.',
      steps: [
        { h: 'A 90-day topic plan', p: 'Built from what your prospective clients search for and ask about.' },
        { h: 'Concurrent campaigns', p: 'Each topic runs as its own campaign, for up to six weeks, across the site, social, email and video.' },
        { h: 'Approve ahead, or let it run', p: 'Every piece is on your calendar a week, two weeks and a month before it goes out.' },
      ],
      proof: [
        P('One client\'s quarter', 'Six concurrent campaigns, each up to six weeks, across sixteen channels. Every square is a post going live.', 'calendar', null, { only: 'cgh2', more: 'This quarter is one part of the system. See the secret sauce.' }),
      ],
    },
  },
  reputation: {
    lead: 'Authority is what strangers and algorithms believe about your expertise. Reputation is what the people who\'ve worked with you say, and how often your referrers are reminded to say it. Both are earned in the client experience, long before anyone writes a review.',
    win: {
      h: 'Turn great client experiences into referrals and five-star reviews.',
      lead: 'Your attorneys and staff earn the reputation, one matter at a time. JurisBranded makes sure the people who lived it remember you, say so, and get heard.',
      items: [
        { h: 'Referrers who remember you', p: 'A regular note worth opening keeps your firm top of mind with former clients, accountants and fellow attorneys.' },
        { h: 'Found the way they were described', p: 'When a referred prospect looks you up, they find the same firm their friend described.' },
        { h: 'Reviews requested at case closure', p: 'Through your CRM where it allows, the ask goes out at the moment the client is happiest.' },
        { h: 'Great reviews, seen where people look', p: 'The best client reviews become short videos and LinkedIn posts, seen by people who never open a review site.' },
      ],
    },
    practice: {
      h: 'Follow one matter from closing to referral.',
      lead: '61% of people who get a recommendation look the firm up before they call. What they find should say what the referrer said.',
      src: { label: 'Martindale-Avvo, Understanding the Legal Consumer 2024', url: 'https://www.martindale-avvo.com/wp-content/uploads/2024/12/Legal-Consumer-Report-2024.pdf' },
      steps: [
        { h: 'The matter closes well', p: 'Your CRM triggers a short, personal review request while the good outcome is fresh.' },
        { h: 'Their words become content', p: 'The best reviews become videos and LinkedIn posts in your firm\'s look, on your calendar before they go out.' },
        { h: 'Referrers hear about it', p: 'A monthly note to clients and referrers keeps your firm the first name that comes to mind.' },
      ],
      proof: [
        P('Every channel, planned ahead', 'Social, video, podcasts and articles for one quarter, each on your calendar before it goes out.', 'calendar', null, { only: 'cdb', more: 'One firm, every channel, every week. See the secret sauce.' }),
        P('A client review, turned into a post', 'One client\'s words, shared in the firm\'s own look. Client details removed.', 'report', 'Placeholder: Jeff to send a law firm review turned into a LinkedIn post or video'),
      ],
    },
    storyLate: true,
    story: {
      eyebrow: 'Dealing with a bad review',
      h: 'Respond to a negative review with everything around it.',
      lead: 'Nobody cares about their face until there\'s a footprint in the middle of it. Most firms think about law firm reviews the day a bad one lands. By then, what a prospect sees around that review decides what they think of it.',
      calls: [
        { label: 'Firm one: six reviews, the newest one angry', q: 'Six reviews, and the latest is one star. I\'ll keep looking.' },
        { label: 'Firm two: a steady stream of happy clients', q: 'One unhappy person out of two hundred, and the firm answered with class. These people sound good.' },
      ],
      close: 'JurisBranded helps you answer a negative review calmly, in your firm\'s own voice, while a steady flow of happy clients does the rest. A bad review can\'t always be removed. It can be answered, and it can be outnumbered.',
    },
    bridge: {
      eyebrow: 'A partnership',
      h: 'Run the firm you intend to become.',
      p: 'Marketing can carry a great client experience a long way. It can\'t create one. The reputation that compounds is earned in every returned call, every status update and every matter closed well, and that work belongs to your attorneys and staff. JurisBranded carries it to the people who should hear about it. Firms that run themselves as the firm they intend to become, not the firm they are today, give the system the most to work with.',
    },
  },
  'follow-through': {
    src: { label: 'Clio, Legal Trends Report 2019', url: 'https://www.clio.com/about/press/clios-legal-trends-report-reveals-law-firms-struggle-to-respond-to-client-inquiries/' },
    lead: '79% of people expect a reply within a day, and when Clio\'s researchers called 500 law firms, only 56% of calls were answered by a person. The moment someone is ready, we make the firm easy to talk to, by chat, by voice, by phone or by form, whichever they prefer.',
    win: {
      h: 'Nobody who is ready to talk slips away.',
      lead: 'Your team keeps practicing. The conversation answers at 9 PM, gathers the basics, and books the call.',
      items: [
        { h: 'Answered at any hour', p: 'Chat, voice, phone or form, whichever the visitor prefers.' },
        { h: 'The basics, before the call', p: 'Your team starts the first conversation already knowing the matter.' },
        { h: 'Follow-up that never forgets', p: 'Every inquiry gets a prompt, polite follow-up, so no one drifts to the next firm.' },
        { h: 'Managed, never AI run amok', p: 'You decide what the conversation covers and what it never says. We manage it every week.' },
      ],
    },
    practice: {
      h: 'Here is one evening.',
      steps: [
        { h: '9 PM: a question', p: 'A visitor asks whether the firm handles their kind of matter.' },
        { h: 'Answered, and booked', p: 'The conversation answers, gathers what your team needs, and books a call.' },
        { h: 'By morning, in your system', p: 'The inquiry is waiting with a summary, and the follow-up is already scheduled.' },
      ],
      proof: [
        P('A real conversation', 'One evening\'s exchange, start to booked call. Names removed.', 'report', 'Placeholder: Jeff to send a sample intake conversation'),
      ],
    },
  },
  intelligence: {
    lead: 'Plenty of firms pay for marketing and never see a plain account of what it did. Every week we show you what was done, where it went, and what it did, plain enough to read aloud in a partners\' meeting.',
    win: {
      h: 'Know what you are paying for, every week.',
      lead: 'No dashboard to log into and no jargon to decode. Just what happened, and what happens next.',
      items: [
        { h: 'A report you can forward', p: 'Written in plain English, short enough to read in a minute.' },
        { h: 'Where every inquiry came from', p: 'Which layer, which piece, which week.' },
        { h: 'Aimed by evidence, not hunch', p: 'Each 90-day topic plan is built from what the last one showed.' },
        { h: 'Your market, watched', p: 'Competitors, and what your clients search for, studied so you don\'t have to.' },
      ],
    },
    practice: {
      h: 'This is the report.',
      steps: [
        { h: 'Monday: it arrives', p: 'One short report, every week, in your inbox.' },
        { h: 'What launched, and what\'s next', p: 'Every piece that went out, where it went, and what is lined up behind it.' },
        { h: 'Every 90 days, re-aim', p: 'The next topic plan leans into what is working.' },
      ],
      proof: [
        P('Last week\'s recap, one client', 'The real thing, firm name pixelated. Every Monday at 7 AM.', 'report', null, { real: true, more: 'This lands every Monday. See the system that fills it.' }),
      ],
    },
  },
};
