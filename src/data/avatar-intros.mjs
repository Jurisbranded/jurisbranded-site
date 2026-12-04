// Avatar intros: one short JOGG video per main page, shown at the left of the page's second section
// (placed like Tanngrisnir in the home film band). Scripts approved by Jeff 2026-12-04.
// Until a page's own render arrives, it plays its speaker's stand-in sample (`sample`, rendered 2026-12-04
// with stand-in avatars: Tessa/Sanna for Gefion, Neil/Michael for Jens; to be redone).
// When a render arrives, drop it in public/media/avatars/<key>.mp4 (+ <key>.webp poster) and set `video: true`.

export const SPEAKERS = {
  gefion: { name: 'Gefion', voice: 'Sanna Hartfield', avatar: 'Alice', face: '/media/stage/gefion.webp', sample: 'gefion-sample' },
  jens: { name: 'Jens', voice: 'Mike, Southern', emotion: 'Confident', avatar: 'Jens Fjenden', face: '/media/stage/jens.webp', sample: 'jens-sample' },
};

export const AVATAR_INTROS = {
  infrastructure: { who: 'gefion', step: 'Opener', video: false,
    script: "Most firms rent their marketing, and the day they stop paying, it disappears. A Managed Brand Infrastructure System is built in seven steps, each one making the next stronger. What we build this month is still bringing you clients next year. Let's walk through it, starting with your brand." },
  brand: { who: 'jens', step: 'Step 1', video: false,
    script: "The first step in building your firm's marketing infrastructure is defining your brand. Your brand decides which clients call: the ones whose cases you enjoy, who send their friends, and who help your firm evolve. We get there with a short online assessment, so you never leave your desk. Once it's defined, everything else speaks with one voice." },
  foundation: { who: 'gefion', step: 'Step 2', video: false,
    script: "After your brand is defined, it needs infrastructure, so the message gets out across every channel, reliably and on brand. That starts with a website your firm owns, fast and secure, that confirms what every referral was told about you. We host it, update it and protect it, so you never touch a plugin again. Next, we make sure people can find it." },
  visibility: { who: 'jens', step: 'Step 3', video: false,
    script: "With the foundation in place, the next step is visibility: being found where people look. Nine in ten people research a legal problem online before they call anyone. Search engines and AI assistants don't recommend the biggest firm. They recommend the one with the clearest answers, so next, we give them those answers." },
  authority: { who: 'gefion', step: 'Step 4', video: false,
    script: "Once people can find you, authority gives them a reason to choose you. Every week, several campaigns launch at once, each answering a question your future clients are asking, across every channel. Hundreds of touch points, and you didn't have to write a single one. Then we let your clients do some of the talking." },
  reputation: { who: 'jens', step: 'Step 5', video: false,
    script: "Authority is what you say. Reputation is what other people say about you, and it's what prospects read before they ever call. We make it easy for happy clients to speak up, so you never have to ask awkwardly at the end of a case. And when someone is ready to call, we make sure they reach you." },
  intake: { who: 'gefion', step: 'Step 6', video: false,
    script: "All that attention turns into clients at intake. Seventy-nine percent of people expect to hear back within a day, yet barely half of calls to law firms reach a person. We make sure every call, form and chat gets a fast answer and lands in front of you organized. Then we show you exactly what it all did." },
  intelligence: { who: 'jens', step: 'Step 7', video: false,
    script: "The last step closes the loop: intelligence. Every Monday at 7 AM, a short report shows what launched, what's next and what it did. Every 90 days, your next topic plan leans into what's working, so the whole system keeps getting sharper. No dashboards to learn, just straight answers." },
  'how-it-works': { who: 'gefion', step: 'Page', video: false,
    script: "Here's the whole process, and you'll notice how little of it is yours. It starts with a short online brand and ethos assessment, then a 90-day topic plan with several campaigns running at once. You're live within weeks, and you see everything before it goes out. You keep practicing law." },
  'who-we-serve': { who: 'jens', step: 'Page', video: false,
    script: "Collections, family law, injury, defense, estates: if you practice it, we'll promote it. Every practice has its own clients, asking their own questions. We learn yours and answer them in your voice, everywhere they look. Find your practice below." },
  results: { who: 'gefion', step: 'Page', video: false,
    script: "Most of a mature firm's business comes from referrals, so your brand's real job is to confirm them. Meet Ralph. His creditors' rights firm has been with us for thirty years. That's business built on relationships, not transactions, and nobody can buy their way across that moat." },
  about: { who: 'jens', step: 'Page', video: false,
    script: "We built the first Managed Brand Infrastructure System for law firms. Yes, we use AI, and every piece is managed, reviewed and on brand. Our job is to make your marketing easy, so you can keep lawyering. And yes, our mascot is a goat." },
};
