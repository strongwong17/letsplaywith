export interface SiteContent {
  hero: {
    badge: string;
    headline: string;
    headlineAccent: string;
    subtext: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  category: {
    label: string;
    headline: string;
    headlineAccent: string;
    description: string;
    pillars: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  howItWorks: {
    label: string;
    headline: string;
    headlineAccent: string;
    components: Array<{
      name: string;
      description: string;
    }>;
    configurations: string[];
  };
  playScenarios: {
    label: string;
    headline: string;
    headlineAccent: string;
    scenarios: Array<{
      id: string;
      label: string;
      title: string;
      narrative: string;
    }>;
  };
  ageTimeline: {
    label: string;
    headline: string;
    headlineAccent: string;
    description: string;
    milestones: Array<{
      age: string;
      label: string;
      description: string;
      playType: string;
    }>;
  };
  philosophy: {
    label: string;
    headline: string;
    description: string;
    inspirations: Array<{
      source: string;
      quote: string;
      detail: string;
    }>;
    principles: string[];
  };
  products: {
    label: string;
    headline: string;
    headlineAccent: string;
    items: Array<{
      name: string;
      pieces: string;
      description: string;
      price: string;
    }>;
  };
  cta: {
    label: string;
    headline: string;
    headlineAccent: string;
    description: string;
    buttonText: string;
    successTitle: string;
    successSubtitle: string;
    disclaimer: string;
  };
}

export const defaultContent: SiteContent = {
  hero: {
    badge: "A New Category of Play",
    headline: "Play is not\na product.",
    headlineAccent: "It is a system.",
    subtext:
      "Modular play furniture that transforms, adapts, and grows. Designed at the intersection of architecture, play, and childhood development.",
    ctaPrimary: "Explore the System",
    ctaSecondary: "How It Works",
  },
  category: {
    label: "The System",
    headline: "Not toys.\nNot furniture.",
    headlineAccent: "A play system.",
    description:
      "We created a new category. Objects that exist between toy and furniture\u2014designed to be reconfigured endlessly, used across contexts, and aged into rather than out of.",
    pillars: [
      {
        number: "01",
        title: "Modular",
        description:
          "Every piece connects. Every configuration is valid. Build, unbuild, rebuild. The system has no wrong answers.",
      },
      {
        number: "02",
        title: "Open-ended",
        description:
          "No instructions. No prescribed outcomes. Children lead their own play. The system follows their imagination.",
      },
      {
        number: "03",
        title: "Grows with the child",
        description:
          "From first steps to first forts. The same components serve different developmental stages, different types of play.",
      },
    ],
  },
  howItWorks: {
    label: "How It Works",
    headline: "Four components.",
    headlineAccent: "Infinite configurations.",
    components: [
      {
        name: "Blocks",
        description:
          "Solid wood cubes in three sizes. The foundation of every configuration.",
      },
      {
        name: "Panels",
        description:
          "Flat surfaces that create walls, ramps, tabletops, and enclosures.",
      },
      {
        name: "Connectors",
        description:
          "Magnetic joints that hold the system together. Silent. Satisfying. Secure.",
      },
      {
        name: "Arches",
        description:
          "Curved elements that introduce organic form. Tunnels, bridges, doorways.",
      },
    ],
    configurations: ["Chair", "Fort", "Table", "Tunnel", "Stage", "Wearable"],
  },
  playScenarios: {
    label: "Play Scenarios",
    headline: "One system.",
    headlineAccent: "Every kind of play.",
    scenarios: [
      {
        id: "solo",
        label: "Solo Play",
        title: "A world of one.",
        narrative:
          "A child alone with the system discovers agency. Stacking, arranging, building enclosures\u2014each action a decision, each structure a statement. This is where confidence begins.",
      },
      {
        id: "parent",
        label: "Parent + Child",
        title: "Building together.",
        narrative:
          "When a parent and child build side by side, the system becomes a language. No screens, no rules\u2014just shared space, shared intention, and the quiet satisfaction of making something together.",
      },
      {
        id: "social",
        label: "Social Play",
        title: "Systems meet systems.",
        narrative:
          "When friends bring their components together, the play multiplies. Negotiate, collaborate, compromise. The modular system teaches social architecture\u2014how to build something bigger than yourself.",
      },
    ],
  },
  ageTimeline: {
    label: "Age Timeline",
    headline: "One system.",
    headlineAccent: "Eight years.",
    description:
      "The system doesn\u2019t expire. It evolves. Each stage unlocks new ways to play, new configurations, and new developmental benefits.",
    milestones: [
      {
        age: "0\u20131",
        label: "Sensory",
        description:
          "Touch, hold, mouth. The first encounter with form and weight. Smooth surfaces, safe edges, natural materials.",
        playType: "Tactile exploration",
      },
      {
        age: "1\u20132",
        label: "Stacking",
        description:
          "Vertical thinking begins. Stack, topple, repeat. Understanding gravity, balance, and cause-and-effect.",
        playType: "Constructive play",
      },
      {
        age: "2\u20134",
        label: "Building",
        description:
          "Horizontal meets vertical. Enclosures emerge. The child creates boundaries and spaces\u2014their first architecture.",
        playType: "Spatial reasoning",
      },
      {
        age: "4\u20136",
        label: "Imagining",
        description:
          "Structures become worlds. A fort is a castle, a spaceship, a shop. The system supports every narrative.",
        playType: "Imaginative play",
      },
      {
        age: "6\u20138",
        label: "Designing",
        description:
          "Intention meets complexity. Plans are made before building. Aesthetic choices emerge. The child becomes a designer.",
        playType: "Design thinking",
      },
    ],
  },
  philosophy: {
    label: "Design Philosophy",
    headline:
      "Designed with the rigor\nof industrial design.\nBuilt with the warmth\nof a parent\u2019s intention.",
    description:
      "We don\u2019t design toys. We design systems for human development. Every curve, every joint, every material choice serves both the child\u2019s growth and the parent\u2019s aesthetic.",
    inspirations: [
      {
        source: "Architecture",
        quote:
          "Form follows function\u2014but in play, function follows imagination.",
        detail:
          "Every component is designed with architectural precision. Load-bearing. Structural. Beautiful in its utility.",
      },
      {
        source: "Systems Design",
        quote: "The value is in the connections, not the pieces.",
        detail:
          "Like the best systems, our play system is greater than the sum of its parts. Each connection multiplies possibility.",
      },
      {
        source: "Montessori",
        quote: "The child is both a hope and a promise for mankind.",
        detail:
          "Self-directed play. Prepared environments. Materials that invite exploration without instruction. We design for autonomy.",
      },
    ],
    principles: [
      "FSC-certified wood",
      "Non-toxic finishes",
      "Precision milled",
      "Tested to EN 71",
      "Designed in Europe",
      "Built to last generations",
    ],
  },
  products: {
    label: "Products",
    headline: "Start anywhere.",
    headlineAccent: "Expand endlessly.",
    items: [
      {
        name: "Starter Set",
        pieces: "24 pieces",
        description:
          "The essential collection. Enough to build a chair, a small fort, or a dozen configurations we haven\u2019t imagined yet.",
        price: "\u20ac189",
      },
      {
        name: "Extended System",
        pieces: "48 pieces",
        description:
          "The full vocabulary. Arches, extended panels, double connectors. For families ready to build bigger worlds.",
        price: "\u20ac349",
      },
      {
        name: "Expansion Pack",
        pieces: "12 pieces",
        description:
          "Add-on components. New shapes, new connectors, new possibilities. Designed to integrate with any existing set.",
        price: "\u20ac89",
      },
    ],
  },
  cta: {
    label: "Early Access",
    headline: "Be part of the",
    headlineAccent: "first system.",
    description:
      "We\u2019re launching to a small group of founding families. Join the waitlist for early access, founding member pricing, and a voice in shaping the system.",
    buttonText: "Join Waitlist",
    successTitle: "Welcome to the system.",
    successSubtitle: "We\u2019ll be in touch soon.",
    disclaimer:
      "No spam. Unsubscribe anytime. We respect your inbox as much as we respect good design.",
  },
};
