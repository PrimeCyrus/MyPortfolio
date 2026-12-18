export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  url: string;
  year: string;
  image?: string;
  repo?: string;
  category?: string;
};

export const featuredProjects: Project[] = [
  {
    title: "AKI Auto Collage",
    category: "Tool",
    blurb:
      "AI-powered Mobile Legends skin collage maker — screenshot recognition, custom layouts and 8K export.",
    tags: ["Web App", "AI", "Gaming"],
    url: "https://akiautocollage.in",
    year: "2026",
    image: "/akiautocollage.png",
  },
  {
    title: "IntelliStudy",
    category: "Productivity",
    blurb:
      "A free, offline study planner for Windows and Android with spaced revision.",
    tags: ["Windows", "Android", "Offline"],
    url: "https://intstudy.vercel.app",
    year: "2026",
    image: "/intstudy.png",
  },
  {
    title: "Beyie",
    category: "Marketplace",
    blurb:
      "Nagaland's marketplace to buy and sell new and used things with people around you.",
    tags: ["Web App", "E-commerce", "Marketplace"],
    url: "https://beyie.vercel.app",
    year: "2026",
    image: "/beyie.png",
  },
  {
    title: "Random Lucky Wheel",
    category: "Tool",
    blurb:
      "Spin the wheel to pick a random winner — fair, fast and fun for giveaways, raffles and classrooms.",
    tags: ["Web App", "Tool"],
    url: "https://luckydrawwheel.netlify.app",
    year: "2026",
    image: "/luckydrawwheel.png",
  },
  {
    title: "QiroEats",
    category: "Food Delivery",
    blurb: "Food delivery from the best local restaurants.",
    tags: ["Web App", "E-commerce"],
    url: "https://qiroeats.netlify.app",
    year: "2026",
    image: "/qiroeats.png",
  },
  {
    title: "AriseFitnessUP",
    category: "Fitness",
    blurb: "A daily quest system that turns fitness into a game.",
    tags: ["Web App", "Fitness"],
    url: "https://arisefitnessup.netlify.app",
    year: "2026",
    image: "/arisefitnessup.png",
  },
  {
    title: "PigTrack",
    category: "Farm Management",
    blurb: "Track herd value, feed, money and profit for a pig farm.",
    tags: ["Web App", "Management"],
    url: "https://pigtrack.netlify.app",
    year: "2026",
    image: "/pigtrack.png",
  },
  {
    title: "Git Journey",
    category: "Data Viz",
    blurb: "A visual coding journey using GitHub stats and projects.",
    tags: ["Next.js", "TypeScript", "Data Visualization"],
    url: "https://gitjourney.netlify.app",
    year: "2026",
    image: "/git-journey.png",
    repo: "https://github.com/PrimeCyrus/GitJourney",
  },
];

export const moreProjects: Project[] = [
  {
    title: "Nagaland Quiz",
    category: "Mobile App",
    blurb: "A timed quiz app on Nagaland and general knowledge.",
    tags: ["Flutter", "Mobile App"],
    url: "https://github.com/PrimeCyrus/NagalandQuiz",
    year: "2025",
  },
];

/* ——— GitHub story (from my real stats) ——— */

/* 7 days x 12 two-hour buckets, intensity 0–4 */
export const rhythm = [
  { day: "Sun", cells: [0, 0, 0, 1, 2, 1, 1, 1, 0, 1, 0, 0] },
  { day: "Mon", cells: [1, 0, 0, 2, 3, 2, 2, 3, 1, 2, 1, 0] },
  { day: "Tue", cells: [0, 1, 0, 2, 4, 3, 2, 4, 2, 3, 1, 1] },
  { day: "Wed", cells: [0, 0, 0, 2, 3, 4, 3, 2, 2, 1, 1, 0] },
  { day: "Thu", cells: [1, 0, 0, 3, 4, 3, 4, 3, 2, 2, 1, 1] },
  { day: "Fri", cells: [0, 0, 0, 2, 3, 2, 3, 2, 1, 2, 1, 0] },
  { day: "Sat", cells: [0, 0, 0, 1, 1, 2, 1, 1, 1, 1, 0, 0] },
];

export const rhythmFacts = [
  {
    label: "Chronotype",
    value: "Early Bird",
    note: "only 26% of commits at night",
  },
  { label: "Weekend activity", value: "19%", note: "of commits on weekends" },
];

export const topProjects = [
  { name: "TheGrimoire", commits: 41 },
  { name: "NagaHaat", commits: 21 },
  { name: "GitJourney", commits: 15 },
];

export const socials = [
  { label: "GitHub", url: "https://github.com/PrimeCyrus" },
  { label: "Twitter", url: "https://x.com/_PrimeCyrus_" },
  {
    label: "Instagram",
    url: "https://instagram.com/_cozybuilder_",
  },
];

export const email = "cyrus.enzlabs@gmail.com";

/* ——— Profile ——— */

export const profile = {
  name: "Cyrus",
  role: ["Developer", "Designer", "Visionary", "Agent Orchestrator"],
  experience: "2 years",
  // [text, highlighted?]
  intro: [
    ["Turning ideas into", false],
    ["apps,", true],
    ["websites", true],
    ["and useful", false],
    ["tools", true],
    ["as an", false],
    ["agentic development expert", true],
    ["— orchestrating", false],
    ["AI agents", true],
    ["through", false],
    ["agentic harnesses", true],
    ["from brief to deployment.", false],
  ] as [string, boolean][],
  summary: [
    ["Engineering-minded", true],
    ["developer.", true],
    ["Expert in", false],
    ["agentic development", true],
    ["— I orchestrate", false],
    ["AI agents", true],
    ["in parallel and ship end-to-end, from", false],
    ["idea to deployment.", true],
    ["I optimize for", false],
    ["speed", true],
    ["with performance budgets, clean systems and best practices baked into every loop, and I lean on", false],
    ["UX psychology", true],
    ["— cognitive load, affordances, mental models — to judge what feels effortless, not just what looks good.", false],
    ["Agentic skills", true],
    ["speed up my", false],
    ["workflows significantly", true],
    ["— multitasking across", false],
    ["parallel subagents", true],
    ["instead of working one task at a time.", false],
    ["2 years in, 40+ projects shipped solo.", false],
  ] as [string, boolean][],
};

export const processSteps = [
  {
    title: "Brief",
    text: "You tell me what you need. I come back with scope, price and a delivery date — no surprises.",
  },
  {
    title: "Design",
    text: "Mockups first, so you see the look and flow before a line of code is written.",
  },
  {
    title: "Build",
    text: "Clean, responsive code with progress you can check along the way. Revisions are included.",
  },
  {
    title: "Ship",
    text: "Deployed, domain connected and tested on real devices. I stay around for fixes after launch.",
  },
];
