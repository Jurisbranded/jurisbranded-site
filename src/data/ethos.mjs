// The ethos assessment (Chrysalis, part 1: the firm's voice). Same questions, keys and scoring as the
// live intake (jurisbranded-live: js/chrysalis-quiz.js + juris-voice.php), so a result taken here never
// has to be repeated after sign-up. Internal keys (Tyr, Frigg, ...) are saved with the lead but NEVER shown.
// Keep this file in step with juris-voice.php when either changes.

export const TRAITS = {
  "O": "Openness",
  "C": "Conscientiousness",
  "E": "Extraversion",
  "A": "Agreeableness",
  "S": "Emotional stability"
};

export const QUESTIONS = [
  {
    "text": "When a client comes to you in crisis, what is your first instinct?",
    "options": [
      [
        "We already know what they need. We’ve mapped the path.",
        "Tyr"
      ],
      [
        "We focus on the human impact and lead with empathy.",
        "Frigg"
      ],
      [
        "We check everything twice so nothing can fail.",
        "Heimdallr"
      ],
      [
        "We take charge, rally everyone and move fast.",
        "Thor"
      ],
      [
        "We find the procedural pressure point and enforce the terms.",
        "Ullr"
      ],
      [
        "We listen, weigh it and solve it. Clients leave calm.",
        "Forseti"
      ],
      [
        "We change the angle and find the answer they don’t expect.",
        "Loki"
      ]
    ]
  },
  {
    "text": "Public opinion turns sharply against your client’s position. How do you respond?",
    "options": [
      [
        "We protect the client’s reputation and how they’re seen.",
        "Frigg"
      ],
      [
        "We turn the attention into momentum.",
        "Thor"
      ],
      [
        "We let the noise pass. The record is what matters.",
        "Ullr"
      ],
      [
        "We check our position for any weakness.",
        "Heimdallr"
      ],
      [
        "We look for a resolution that restores balance.",
        "Forseti"
      ],
      [
        "We change the story entirely.",
        "Loki"
      ],
      [
        "We play the long game and steer the conversation over time.",
        "Tyr"
      ]
    ]
  },
  {
    "text": "What defines your ideal client?",
    "options": [
      [
        "Someone who trusts our plan completely.",
        "Tyr"
      ],
      [
        "Someone whose life or legacy we can protect.",
        "Frigg"
      ],
      [
        "An ambitious client who wants a partner to grow with.",
        "Thor"
      ],
      [
        "Someone who knows results come from process, not persuasion.",
        "Ullr"
      ],
      [
        "A client who values fairness and long-term trust.",
        "Forseti"
      ],
      [
        "Someone ready to challenge how things have always been done.",
        "Loki"
      ],
      [
        "Someone who needs precision and flawless execution.",
        "Heimdallr"
      ]
    ]
  },
  {
    "text": "How does your firm usually make decisions?",
    "options": [
      [
        "Through long-range planning and clear structure.",
        "Tyr"
      ],
      [
        "Together, with the client’s interests at the center.",
        "Frigg"
      ],
      [
        "Carefully, from the data, with little tolerance for risk.",
        "Heimdallr"
      ],
      [
        "Quickly and confidently, on instinct.",
        "Thor"
      ],
      [
        "By what the agreements say, then we act without debate.",
        "Ullr"
      ],
      [
        "Through discussion and mutual respect.",
        "Forseti"
      ],
      [
        "We try something new and adjust as we go.",
        "Loki"
      ]
    ]
  },
  {
    "text": "What sets your firm apart?",
    "options": [
      [
        "Planning and long-term positioning.",
        "Tyr"
      ],
      [
        "Deep compassion and fierce advocacy.",
        "Frigg"
      ],
      [
        "Technical precision and flawless execution.",
        "Heimdallr"
      ],
      [
        "Confidence, presence and an instinct for growth.",
        "Thor"
      ],
      [
        "Procedural rigor and relentless follow-through.",
        "Ullr"
      ],
      [
        "Trust, patience and calm under pressure.",
        "Forseti"
      ],
      [
        "Fresh thinking and the energy to try it.",
        "Loki"
      ]
    ]
  },
  {
    "text": "A major change hits your practice area. What’s your first move?",
    "options": [
      [
        "Study the long-term impact and adjust the plan.",
        "Tyr"
      ],
      [
        "Check on our clients and our team first.",
        "Frigg"
      ],
      [
        "Review our systems and update how we work.",
        "Heimdallr"
      ],
      [
        "Move fast and seize the opportunity.",
        "Thor"
      ],
      [
        "Confirm which obligations still bind, and enforce them.",
        "Ullr"
      ],
      [
        "Gather the facts and find our footing.",
        "Forseti"
      ],
      [
        "Use the change to rewrite the rules.",
        "Loki"
      ]
    ]
  },
  {
    "text": "How do you want your firm to be remembered?",
    "options": [
      [
        "As the authority that set the standard.",
        "Tyr"
      ],
      [
        "For the lives we protected and improved.",
        "Frigg"
      ],
      [
        "For work that was flawless, every time.",
        "Heimdallr"
      ],
      [
        "As the firm that always won the room.",
        "Thor"
      ],
      [
        "As the firm whose agreements always held.",
        "Ullr"
      ],
      [
        "For bringing order to impossible conflicts.",
        "Forseti"
      ],
      [
        "For changing how the profession works.",
        "Loki"
      ]
    ]
  }
];

export const TIEBREAKERS = [
  {
    "q": "When it truly matters, which sounds most like your firm?",
    "o": {
      "Tyr": "We see three moves ahead and plan for them.",
      "Frigg": "We make sure our clients feel looked after.",
      "Heimdallr": "We get every detail right.",
      "Thor": "We move first and lead from the front.",
      "Forseti": "We stay calm and find the fair answer.",
      "Loki": "We find the move nobody else sees.",
      "Ullr": "We hold everyone to the terms."
    }
  },
  {
    "q": "What would your best client say about you?",
    "o": {
      "Tyr": "\"They always knew where this was going.\"",
      "Frigg": "\"They genuinely cared about me.\"",
      "Heimdallr": "\"Nothing slipped through the cracks.\"",
      "Thor": "\"They got it done, fast.\"",
      "Forseti": "\"They made a hard thing feel manageable.\"",
      "Loki": "\"I'd never have thought of that.\"",
      "Ullr": "\"They made sure I got what I was owed.\""
    }
  },
  {
    "q": "Which would you least want to give up?",
    "o": {
      "Tyr": "Our long-range view.",
      "Frigg": "Our client relationships.",
      "Heimdallr": "Our standards.",
      "Thor": "Our momentum.",
      "Forseti": "Our reputation for fairness.",
      "Loki": "Our freedom to try new things.",
      "Ullr": "Our procedural edge."
    }
  }
];

export const PROFILES = {
  "Tyr": {
    "name": "The Strategist",
    "slug": "strategist",
    "voice": "Measured and far-sighted.",
    "lead": "Your firm thinks several moves ahead. Clients come to you for the plan, and they stay because the plan works.",
    "how": [
      "Pieces that show where things are heading, not just where they stand.",
      "Clear reasoning a client can follow and repeat to their family or board.",
      "Weighty, never breathless. Every claim earns its place."
    ],
    "traits": {
      "C": 1,
      "O": 1,
      "S": 1
    }
  },
  "Frigg": {
    "name": "The Advocate",
    "slug": "advocate",
    "voice": "Warm and protective.",
    "lead": "Your firm leads with the person, not the file. Clients feel safe with you before they understand the law.",
    "how": [
      "The client's situation first, the firm second.",
      "Plain reassurance, never pressure.",
      "Kind in tone, even on the hardest subjects."
    ],
    "traits": {
      "A": 2,
      "E": 1,
      "S": 1
    }
  },
  "Heimdallr": {
    "name": "The Technician",
    "slug": "technician",
    "voice": "Precise and thorough.",
    "lead": "Your firm gets the details right and catches the problem before it becomes one.",
    "how": [
      "Clear structure and accurate detail in every piece.",
      "Careful claims you can stand behind. Nothing overstated.",
      "Practical checklists and \"what to watch for\" guidance."
    ],
    "traits": {
      "C": 2,
      "O": -1,
      "E": -1
    }
  },
  "Thor": {
    "name": "The Rainmaker",
    "slug": "rainmaker",
    "voice": "Confident and energetic.",
    "lead": "Your firm leads from the front and is at its best in the room with people.",
    "how": [
      "Active, confident sentences that lead with the point.",
      "Strong openings and a clear invitation to talk.",
      "Your attorneys' presence comes through, not hidden behind the firm name."
    ],
    "traits": {
      "E": 2,
      "S": 2,
      "A": -1
    }
  },
  "Forseti": {
    "name": "The Diplomat",
    "slug": "diplomat",
    "voice": "Calm and steady.",
    "lead": "Your firm stays even when everyone else is rattled, and finds the fair way through.",
    "how": [
      "An unhurried voice that never raises the temperature.",
      "Balanced pieces that show both sides before the answer.",
      "Steady facts that let readers feel safe with you."
    ],
    "traits": {
      "A": 1,
      "S": 1,
      "C": 1
    }
  },
  "Loki": {
    "name": "The Disruptor",
    "slug": "disruptor",
    "voice": "Curious and inventive.",
    "lead": "Your firm finds the answer others miss and is willing to try what has not been done before.",
    "how": [
      "A fresh angle in every piece, never the article everyone else wrote.",
      "One new idea at a time, always backed by proof.",
      "The smarter path, not the riskier one."
    ],
    "traits": {
      "O": 2,
      "C": -1,
      "E": 1
    }
  },
  "Ullr": {
    "name": "The Enforcer",
    "slug": "enforcer",
    "voice": "Direct and relentless.",
    "lead": "Your firm knows the rules better than anyone and makes sure they are followed.",
    "how": [
      "Short, direct sentences that say exactly what happens next.",
      "Process made visible: the steps, the deadlines, the leverage.",
      "Firm without being harsh."
    ],
    "traits": {
      "C": 2,
      "A": -1,
      "E": -1
    }
  }
};
