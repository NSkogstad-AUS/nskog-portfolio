export type RepoCardContributor = {
  login: string;
  avatar: string;
  profileUrl: string;
};

export type RepoCardData = {
  name: string;
  fullName: string;
  stars: number;
  description: string | null;
  contributors: RepoCardContributor[];
  footerMetricValue?: number;
  footerMetricLabel?: string;
  footerMetricIcon?: string;
  hideFooterAvatars?: boolean;
};

export type ProjectLink = { label: string; href: string; icon?: string };

export type ProjectEntry = {
  slug: string;
  owner: string;
  repo: string;
  title: string;
  summary: string;
  customDescription: string;
  context: string;
  approach: string;
  fallback: RepoCardData;
  previewVideo?: string;
  previewImage?: string;
  previewPoster?: string;
  images?: ProjectImage[];
  tags: string[];
  timeline: string;
  role: string;
  stack: string[];
  highlights: string[];
  learnings: string[];
  links: ProjectLink[];
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export const projects: ProjectEntry[] = [
  {
    slug: "aden-hive",
    owner: "aden-hive",
    repo: "hive",
    title: "Hive",
    previewVideo: "/assets/pm-hive.mp4",
    previewPoster: "/assets/pm-hive-poster.jpg",
    summary: "Outcome-driven agent framework for building, running, and evolving autonomous AI worker systems.",
    customDescription:
      "Outcome-driven agent framework from Aden for building adaptive multi-agent systems with human-in-the-loop controls.",
    context:
      "Hive is an open-source framework from Aden for teams that need AI agents to run real business processes, not just toy demos. The product centers on describing an outcome in natural language, then letting a queen agent generate and coordinate a swarm of worker agents around that goal.",
    approach:
      "The framework combines goal-driven graph generation, parallel execution, human-in-the-loop nodes, browser tooling, and real-time observability so agents can be deployed with stronger guardrails. It is designed to capture failures, evolve the graph, and redeploy, which makes the system feel much closer to an adaptive production runtime than a static chain of prompts.",
    fallback: {
      name: "hive",
      fullName: "aden-hive/hive",
      stars: 9600,
      description:
        "Outcome-driven agent framework from Aden for building adaptive multi-agent systems with human-in-the-loop controls.",
      contributors: [],
      footerMetricValue: 183,
      footerMetricLabel: "Contributors",
      footerMetricIcon: "people",
      hideFooterAvatars: true,
    },
    tags: ["AI", "YC Startup", "Agentic AI", "Open Source"],
    timeline: "2026",
    role: "Open Source Contributor",
    stack: ["Python", "TypeScript", "Multi-Agent Systems", "MCP", "LiteLLM"],
    highlights: [
      "Goal-driven generation: lets users describe outcomes in natural language and turns them into agent graphs plus connection code.",
      "Adaptive runtime: captures failures, recalibrates against objectives, and evolves the agent graph over time.",
      "Operational guardrails: includes human-in-the-loop intervention, browser use, credential management, and live observability for production-style workflows.",
    ],
    learnings: [
      "Agent platforms become more useful when they optimize for outcomes and control loops instead of only prompt orchestration.",
      "Human-in-the-loop tooling is a product feature, not just a safety add-on, when agents touch real workflows.",
      "A strong open-source distribution model can make a complex AI runtime easier to evaluate, trust, and adopt.",
    ],
    links: [
      { label: "GitHub Repo", href: "https://github.com/aden-hive/hive", icon: "github" },
    ],
  },
  {
    slug: "multi-domain-theater",
    owner: "NSkogstad-AUS",
    repo: "multi-domain-theater-rts",
    title: "Multi-Domain Theater",
    summary: "Real-time air, sea, underwater and ground simulation with a Rust engine and an interactive 3D map.",
    customDescription:
      "Multi-domain RTS simulation with a Rust physics engine and a Three.js console over real terrain and city data.",
    previewVideo: "/assets/pm-theater.mp4",
    previewPoster: "/assets/pm-theater-poster.jpg",
    context:
      "A real-time simulation where air, surface, underwater and ground units share one clock and move across a 1,000 km theater built from real terrain. You can command units, speed up time, and zoom from a regional view down to individual city buildings.",
    approach:
      "A Rust server runs the fixed-step physics and streams world state over WebSockets to a React and Three.js console. Each domain has its own motion model, with wind, current and sea state. The map combines NOAA elevation data with OpenStreetMap and Overture buildings, streamed in tiles as the camera moves, and everything runs locally with no map API. All units and exercises are fictional.",
    fallback: {
      name: "multi-domain-theater-rts",
      fullName: "NSkogstad-AUS/multi-domain-theater-rts",
      stars: 0,
      description: "Multi-domain RTS simulation with a Rust engine and a Three.js console.",
      contributors: [],
    },
    tags: ["Rust", "Three.js", "Simulation", "WebSockets"],
    timeline: "2026",
    role: "Software Engineer",
    stack: ["Rust", "TypeScript", "React", "Three.js", "Tokio", "Axum", "WebSockets"],
    highlights: [
      "Four-domain physics: fixed-wing and rotary flight, ships, submarines and ground vehicles run in one fixed-step engine.",
      "City-scale map: 2.2 million mapped buildings stream in by detail level as you zoom.",
      "Road routing: ground orders plan along a road graph of 6.8 million edges, built from OpenStreetMap.",
      "Weather and replay: satellite cloud layers follow the simulation clock, and past runs can be recorded and replayed.",
    ],
    learnings: [],
    links: [
      { label: "GitHub Repo", href: "https://github.com/NSkogstad-AUS/multi-domain-theater-rts", icon: "github" },
    ],
  },
  {
    slug: "nori-website",
    owner: "NSkogstad-AUS",
    repo: "nori-website",
    title: "Nori Website",
    summary: "The public website for Nori, a product for focused beta tests and on-page feedback.",
    customDescription: "Nori's product website: beta testing without the busywork, with an interactive demo and early-access signup.",
    previewVideo: "/assets/pm-nori.mp4",
    previewPoster: "/assets/pm-nori-poster.jpg",
    context:
      "The website for Nori, a beta-testing product that helps teams gather feedback on the exact page a tester is using. It introduces a simple workflow: set a test goal, share a link, and review feedback with its context.",
    approach:
      "An interactive demo lets visitors try leaving feedback directly on a page. The site explains the testing workflow, separates planned features from the current experience, and offers an early-access signup.",
    fallback: {
      name: "nori-website",
      fullName: "NSkogstad-AUS/nori-website",
      stars: 0,
      description: "Nori's public website for focused beta tests and contextual feedback.",
      contributors: [],
    },
    tags: ["Product website", "Beta testing", "Interactive demo"],
    timeline: "2026",
    role: "Website Development",
    stack: [],
    highlights: [
      "Interactive demo: lets visitors try leaving feedback on a page.",
      "Product walkthrough: explains the goal, tester link, and feedback review workflow.",
      "Early access: gives visitors a way to join the Nori waitlist.",
    ],
    learnings: [],
    links: [
      { label: "Visit Nori", href: "https://withnori.co/", icon: "box-arrow-up-right" },
      { label: "GitHub Repo", href: "https://github.com/NSkogstad-AUS/nori-website", icon: "github" },
    ],
  },
  {
    slug: "nori-dashboard",
    owner: "NSkogstad-AUS",
    repo: "nori-implementation",
    title: "Nori Dashboard",
    summary: "The product dashboard for Nori's beta-testing and contextual feedback workflow.",
    customDescription: "The Nori product dashboard, bringing focused beta tests and contextual feedback into one workspace.",
    previewVideo: "/assets/pm-nori-dashboard.mp4",
    previewPoster: "/assets/pm-nori-dashboard-poster.jpg",
    context:
      "The dashboard side of Nori, a product for focused beta tests and feedback left directly on a page. This project is separate from Nori's public-facing website.",
    approach:
      "The product workflow centers on setting a test goal, sharing a link with testers, and reviewing their feedback alongside its page context.",
    fallback: {
      name: "nori-implementation",
      fullName: "NSkogstad-AUS/nori-implementation",
      stars: 0,
      description: "The product dashboard for Nori's focused beta-testing workflow.",
      contributors: [],
    },
    tags: ["Dashboard", "Beta testing", "Contextual feedback"],
    timeline: "2026",
    role: "Dashboard Development",
    stack: [],
    highlights: [],
    learnings: [],
    links: [
      { label: "GitHub Repo", href: "https://github.com/NSkogstad-AUS/nori-implementation", icon: "github" },
    ],
  },
  {
    slug: "lyra-airtable-clone",
    owner: "NSkogstad-AUS",
    repo: "nskog-lyra-airtable_clone",
    title: "Airtable Clone",
    previewVideo: "/assets/pm-airtable.mp4",
    previewPoster: "/assets/pm-airtable-poster.jpg",
    summary:
      "Airtable-style data platform with Google auth, saved grid views, and virtualized performance up to 1,000,000 records.",
    customDescription:
      "Full-stack Airtable clone with Google authentication, movable tables, saved grid views, and fast large-record performance.",
    context:
      "Built as a product-style Airtable clone focused on making the tables page feel complete rather than shipping a shallow UI copy. The main challenge was getting spreadsheet-like interactions, per-user data isolation, and large-table performance to work together cleanly.",
    approach:
      "I used a T3 stack with Next.js, tRPC, Drizzle, PostgreSQL, NextAuth, TanStack Table, TanStack Virtual, and dnd-kit to recreate the main Airtable workflow. Search, filtering, sorting, and view state are pushed into the backend so large datasets stay responsive, while Google login, per-user bases, multiple grids, inline edits, and draggable tables keep the product feeling close to a real multi-user tool.",
    fallback: {
      name: "nskog-lyra-airtable_clone",
      fullName: "NSkogstad-AUS/nskog-lyra-airtable_clone",
      stars: 0,
      description:
        "Full-stack Airtable clone with Google authentication, saved grid views, and virtualized large-table performance.",
      contributors: [],
    },
    images: [
      {
        src: "/assets/sh-air1-x.png",
        alt: "Airtable clone login screen",
        caption: "Google-authenticated entry flow for the Airtable clone.",
      },
      {
        src: "/assets/sh-air2-x.png",
        alt: "Airtable clone grid views interface",
        caption: "Multiple grid views with sortable, hideable fields and saved table configuration.",
      },
      {
        src: "/assets/sh-air3-x.png",
        alt: "Airtable clone tables workspace",
        caption: "Tables workspace with search, filtering, sorting, and large-record performance.",
      },
    ],
    tags: ["next.js", "tRPC", "postgresSQL", "drizzle", "tanstack", "next-auth"],
    timeline: "2026",
    role: "Full-stack Engineer",
    stack: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "Drizzle ORM",
      "PostgreSQL",
      "NextAuth",
      "TanStack Table",
      "TanStack Virtual",
      "dnd-kit",
      "Tailwind CSS",
    ],
    highlights: [
      "Large-scale tables: supports fast interaction across up to 1,000,000 records with virtualized scrolling and backend-driven queries.",
      "Saved grid workflows: lets users create multiple grids, rename them, hide/show fields, sort columns, filter records, and search through table data.",
      "Real product plumbing: includes Google authentication, user-specific data, inline editing, movable tables, and working backend services behind the tables page.",
    ],
    learnings: [
      "Database-level search, filtering, and sorting matter once record counts get large; doing this client-side falls over quickly.",
      "Spreadsheet-like products feel simple only when keyboard movement, inline edits, and drag interactions stay predictable together.",
      "Per-user data boundaries and saved view configuration are core product features, not just backend details, in tools like Airtable.",
    ],
    links: [
      { label: "Live Site", href: "https://nskog-lyra-airtable-clone.vercel.app", icon: "box-arrow-up-right" },
      {
        label: "GitHub Repo",
        href: "https://github.com/NSkogstad-AUS/nskog-lyra-airtable_clone",
        icon: "github",
      },
    ],
  },

];

export const findProject = (slug?: string) => {
  if (!slug) return undefined;
  return projects.find((project) => project.slug.toLowerCase() === slug.toLowerCase());
};
