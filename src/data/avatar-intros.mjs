// Avatar intros: one short JOGG video per main page, shown at the left of the page's second section
// (placed like Tanngrisnir in the home film band). Scripts approved by Jeff 2026-12-04.
// Until a page's own render arrives, it plays its speaker's stand-in sample (`sample`, rendered 2026-12-04
// with stand-in avatars: Tessa/Sanna for Gefion, Neil/Michael for Jens; to be redone).
// 2026-12-08: the seven layer intros re-rendered on the new avatars (Gefion Vertical 461633, voice Sanna Hartfield;
// Jens Fjenden 373000, voice Mike Southern) with the spokesperson-script-v1 lines (Gefion opens on Brand).
// A page can point at a differently named clip with `file` (Follow-Through still plays intake.mp4).
// When a render arrives, drop it in public/media/avatars/<key>.mp4 (+ <key>.webp poster) and set `video: true`.

export const SPEAKERS = {
  gefion: { name: 'Gefion', voice: 'Sanna Hartfield', avatar: 'Gefion Vertical', face: '/media/stage/gefion.webp', sample: 'gefion-sample' },
  tanngrisnir: { name: 'Tanngrisnir', voice: 'WAN 3.0 native, bass fix B', avatar: 'Tanngrisnir (WAN start frame s2-arms-relaxed)', face: '/media/stage/tg_wink_first.webp' },
  jens: { name: 'Jens', voice: 'Mike, Southern', emotion: 'Confident', avatar: 'Jens Fjenden', face: '/media/stage/jens.webp', sample: 'jens-sample' },
};

export const AVATAR_INTROS = {
  // 2026-12-30: hub pages belong to Tanngrisnir ("the goat guards the doors, the humans explain the rooms").
  // Infrastructure = WAN take 7. To swap back to Gefion's opener, replace this entry with the commented one below.
  infrastructure: { who: 'tanngrisnir', step: 'Opener', video: true, file: 'tanngrisnir-infrastructure',
    script: "This is my territory. Seven layers, built once, and every one keeps working for your firm while you practice law. The side of a bus, a billboard, an ad: they have their place, but they vanish the day you stop paying. JurisBranded's Brand Infrastructure system doesn't. It compounds, week after week. The first room is Your Brand. Step inside. Gefion will show you how to move ahead." },
  services: { who: 'tanngrisnir', step: 'Hub', video: true, file: 'tanngrisnir-services',
    script: "You want to know what we do? All of it. Your website, search, content, social, reviews, intake and reporting, managed and on brand, and none of it lands on your desk. You keep practicing law. Pick any service below. I'll be right here, keeping the competition off your turf." },
  // infrastructure: { who: 'gefion', step: 'Opener', video: true,
  // script: "Most firms rent their marketing, and the day they stop paying, it disappears. A Managed Brand Infrastructure System is built in seven steps, each one making the next stronger. What we build this month is still bringing you clients next year. Let's walk through it, starting with your brand." },
  brand: { who: 'gefion', step: 'Step 1', video: true,
    script: "The JurisBranded Brand Infrastructure System starts with your brand: who your firm is, and the clients it's built to serve. It matters because the right clients choose you, then send others just like them. And the system gives your brand a solid, modern foundation to live on." },
  foundation: { who: 'jens', step: 'Step 2', video: true,
    script: "Next, the system gives your brand a home as solid as your reputation: your site, built modern and scoring a perfect 100. It matters because most people who are referred to you look you up before they call. That foundation becomes the springboard for visibility." },
  visibility: { who: 'gefion', step: 'Step 3', video: true,
    script: "From that foundation, the system puts your firm everywhere your future clients look: search, maps, AI answers and social. The more places you appear, the more often you're found and recommended, so people arrive at your firm predisposed to know, like and trust you. That's the power of visibility, and the next layer, authority, builds on it." },
  authority: { who: 'jens', step: 'Step 4', video: true,
    script: "If you tell people you're the best, you have to prove it. If they tell you, they already believe it. Every week, the system publishes your attorneys' knowledge in your firm's own voice, so search, AI and the people who read it tell your future clients for you, and your reputation confirms it." },
  reputation: { who: 'gefion', step: 'Step 5', video: true,
    script: "Reputation is what the people who've worked with you say about you, and it's earned in the client experience long before anyone writes a review. The system keeps your firm in front of those clients and referrers, asks for the review when the matter closes, and turns the best words into posts and videos your future clients will see. And when one of their referrals picks up the phone, intake is ready." },
  'follow-through': { who: 'jens', step: 'Step 6', video: true, file: 'intake',
    script: "The system turns a visitor into a conversation, answered in your firm's voice, at any hour. It matters because every call you've earned deserves a real answer. And every conversation feeds intelligence." },
  intelligence: { who: 'gefion', step: 'Step 7', video: true,
    script: "Every Monday, the system shows you what worked, in plain English. It matters because you'll always know your marketing is working. And what it learns sharpens your brand, so The JurisBranded Brand Infrastructure System grows stronger with every turn." },
  'how-it-works': { who: 'gefion', step: 'Page', video: true,
    script: "Here's the whole process, and you'll notice how little of it is yours. It starts with a short online brand and ethos assessment, then a 90-day topic plan with several campaigns running at once. You're live within weeks, and you see everything before it goes out. You keep practicing law." },
  'who-we-serve': { who: 'jens', step: 'Page', video: true,
    script: "Collections, family law, injury, defense, estates: if you practice it, we'll promote it. Every practice has its own clients, asking their own questions. We learn yours and answer them in your voice, everywhere they look. Find your practice below." },
  results: { who: 'gefion', step: 'Page', video: true,
    script: "Most of a mature firm's business comes from referrals, so your brand's real job is to confirm them. Meet Ralph. His creditors' rights firm has been with us for decades. That's business built on relationships, not transactions, and nobody can buy their way across that moat." },
  about: { who: 'jens', step: 'Page', video: true,
    script: "We built the first Managed Brand Infrastructure System for law firms. Yes, we use AI, and every piece is managed, reviewed and on brand. Our job is to make your marketing easy, so you can keep lawyering. And yes, our mascot is a goat." },
};
