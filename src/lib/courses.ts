export type CourseStatus = "enrolling" | "coming-soon";
export type CourseCategory = "Design" | "Development" | "Marketing" | "Business";
export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type Course = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  status: CourseStatus;
  category: CourseCategory;
  level: CourseLevel;
  duration: string;
  cohort: string;
  gradient: string;
  accent: string;
  tools: string[];
  outcomes: string[];
  modules: { title: string; lessons: string[] }[];
  forYou: { title: string; desc: string }[];
  /** Instructor names — supports multiple per course. */
  instructors: string[];
  mentor: {
    name: string;
    title: string;
    bio: string;
    tags: string[];
  };
  priceOneTime: string;
  priceMonthly: string;
};

export const COURSES: Course[] = [
  {
    slug: "ui-ux",
    name: "UI/UX",
    short: "Design digital products users love — wireframe to polished UI.",
    tagline: "From research to ship-ready interfaces.",
    description:
      "Hands-on training that takes you from zero to portfolio-ready product designer. Every concept is taught through real projects and reviewed by working designers.",
    status: "enrolling",
    category: "Design",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#0015FF] via-[#4B5BFF] to-[#8A95FF]",
    accent: "text-[#0015FF]",
    tools: ["Figma", "FigJam", "Notion", "Maze"],
    instructors: ["Fresh", "Dre", "Emma"],
    outcomes: [
      "Design complete app and website interfaces from scratch",
      "Create and maintain reusable design systems",
      "Conduct UX research and translate findings into design",
      "Build interactive prototypes to present to clients",
      "Deliver and defend your design decisions with confidence",
      "Build 3–5 real portfolio pieces",
    ],
    modules: [
      { title: "Figma fundamentals", lessons: ["Frames & layers", "Auto-layout", "Components & variants"] },
      { title: "UX foundations", lessons: ["User research", "Personas", "Journey mapping"] },
      { title: "Wireframing & IA", lessons: ["Low-fi sketches", "Information architecture", "User flows"] },
      { title: "High-fidelity UI", lessons: ["Visual hierarchy", "Typography systems", "Colour theory"] },
      { title: "Design systems", lessons: ["Tokens & primitives", "Component libraries"] },
      { title: "Prototyping & client work", lessons: ["Interactive prototypes", "Hand-off to devs"] },
      { title: "Capstone & portfolio", lessons: ["Real client brief", "Portfolio polish"] },
    ],
    forYou: [
      { title: "Complete beginners", desc: "No prior design experience needed — we start at zero." },
      { title: "Students & graduates", desc: "Build a portfolio that gets you hired before you finish school." },
      { title: "Entrepreneurs", desc: "Stop hiring designers — design your own product from scratch." },
      { title: "Developers crossing over", desc: "Add a strong UI/UX layer to your existing technical skills." },
    ],
    mentor: {
      name: "Fresh",
      title: "Senior Product Designer",
      bio: "Lead UI/UX instructor. Brings live client work into every session, supported by Dre and Emma.",
      tags: ["Figma", "UX Research", "Design Systems", "Prototyping"],
    },
    priceOneTime: "150,000 XAF",
    priceMonthly: "55,000 XAF/mo",
  },

  {
    slug: "wordpress",
    name: "WordPress",
    short: "Build and maintain professional WordPress sites for real clients.",
    tagline: "The web platform that pays rent for African builders.",
    description:
      "Most of the African web runs on WordPress. Learn to design, build, secure and maintain WordPress sites that clients pay for, year after year.",
    status: "enrolling",
    category: "Development",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#0F6E56] via-[#1E9E7A] to-[#7BD2B2]",
    accent: "text-[#0F6E56]",
    tools: ["WordPress", "Elementor", "WooCommerce", "Yoast"],
    instructors: ["Henry", "Perry", "Yann"],
    outcomes: [
      "Set up and configure WordPress on any hosting",
      "Build custom layouts with Elementor and block themes",
      "Launch ecommerce stores with WooCommerce",
      "Secure, back up and maintain client sites",
      "Build a retainer-based maintenance business",
    ],
    modules: [
      { title: "WordPress core", lessons: ["Install", "Themes", "Plugins"] },
      { title: "Page building", lessons: ["Elementor", "Block themes"] },
      { title: "WooCommerce", lessons: ["Products", "Checkout", "Payments"] },
      { title: "Security & SEO", lessons: ["Hardening", "Yoast", "Sitemaps"] },
      { title: "Maintenance & backups", lessons: ["UpdraftPlus", "Retainer model"] },
      { title: "Capstone", lessons: ["Client site", "Hand-off"] },
    ],
    forYou: [
      { title: "Freelance web pros", desc: "Earn from WordPress builds + monthly retainers." },
      { title: "SME owners", desc: "Manage your own site without an agency." },
      { title: "Marketers", desc: "Launch and iterate on landing pages quickly." },
    ],
    mentor: {
      name: "Henry",
      title: "Senior WordPress Developer",
      bio: "Lead WordPress instructor. Co-taught with Perry and Yann — three working professionals shipping live client sites.",
      tags: ["WordPress", "WooCommerce", "Maintenance"],
    },
    priceOneTime: "150,000 XAF",
    priceMonthly: "55,000 XAF/mo",
  },

  {
    slug: "graphic-design",
    name: "Graphic Design",
    short: "Visual fundamentals — type, colour, layout, composition.",
    tagline: "The visual craft that underpins everything.",
    description:
      "Master the visual fundamentals every designer needs — typography, colour, composition, layout — and the tools to execute (Figma, Photoshop, Illustrator).",
    status: "enrolling",
    category: "Design",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#FFB45A] via-[#FF7A45] to-[#B5235D]",
    accent: "text-[#B5235D]",
    tools: ["Figma", "Photoshop", "Illustrator"],
    instructors: ["Emma", "Dre"],
    outcomes: [
      "Apply typography, colour and layout theory in real work",
      "Create posters, social assets and print-ready files",
      "Use Figma, Photoshop and Illustrator confidently",
      "Build a focused graphic design portfolio",
    ],
    modules: [
      { title: "Design fundamentals", lessons: ["Grid", "Hierarchy", "Balance"] },
      { title: "Typography", lessons: ["Type pairing", "Type systems"] },
      { title: "Colour theory", lessons: ["Palettes", "Accessibility"] },
      { title: "Layout & composition", lessons: ["Editorial", "Marketing"] },
      { title: "Toolchain", lessons: ["Figma", "Photoshop", "Illustrator"] },
      { title: "Capstone", lessons: ["Brief", "Portfolio piece"] },
    ],
    forYou: [
      { title: "Aspiring designers", desc: "Start with the visual fundamentals every designer needs." },
      { title: "Marketers", desc: "Make polished assets without waiting on a designer." },
      { title: "Entrepreneurs", desc: "Brand your product visually from day one." },
    ],
    mentor: {
      name: "Emma",
      title: "Graphic Designer & Brand Lead",
      bio: "Lead graphic design instructor. Co-taught with Dre. Both ship visual work for African brands and startups.",
      tags: ["Graphic Design", "Typography", "Layout"],
    },
    priceOneTime: "150,000 XAF",
    priceMonthly: "55,000 XAF/mo",
  },

  {
    slug: "video-editing",
    name: "Video Editing",
    short: "Cut, colour and ship short-form and long-form video.",
    tagline: "The visual storytelling skill clients want now.",
    description:
      "Learn the craft of video editing — story structure, pacing, colour, sound — using the tools working editors actually use. Output: portfolio reel + monetisable skill.",
    status: "enrolling",
    category: "Design",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#3D1F0F] via-[#7A3A14] to-[#FFB45A]",
    accent: "text-[#FF7A45]",
    tools: ["DaVinci Resolve", "CapCut", "Premiere Pro"],
    instructors: ["Dre", "Kampete"],
    outcomes: [
      "Edit short-form (TikTok / Reels) and long-form (YouTube) video",
      "Master pacing, transitions and sound design",
      "Colour grade with primary + secondary tools",
      "Build a 5–7 piece editing reel",
    ],
    modules: [
      { title: "Story & pacing", lessons: ["Structure", "Cuts", "Pacing"] },
      { title: "Tool fluency", lessons: ["Resolve", "CapCut", "Premiere"] },
      { title: "Sound", lessons: ["Music", "SFX", "VO mixing"] },
      { title: "Colour", lessons: ["Primary", "Looks", "Match shots"] },
      { title: "Motion graphics basics", lessons: ["Lower thirds", "Titles"] },
      { title: "Capstone reel", lessons: ["Brief", "Portfolio cut"] },
    ],
    forYou: [
      { title: "Content creators", desc: "Edit your own work to a professional standard." },
      { title: "Aspiring editors", desc: "Build a reel and start taking paid work." },
      { title: "Marketers", desc: "Ship campaign-quality video without hiring out." },
    ],
    mentor: {
      name: "Dre",
      title: "Video Editor & Motion Designer",
      bio: "Lead video editing instructor. Co-taught with Kampete. Both edit for African creators and brands daily.",
      tags: ["Video Editing", "Colour", "Sound"],
    },
    priceOneTime: "150,000 XAF",
    priceMonthly: "55,000 XAF/mo",
  },

  {
    slug: "ai-fluency",
    name: "AI Fluency",
    short: "Use AI tools fluently for design, code, writing and research.",
    tagline: "The new literacy — for builders.",
    description:
      "AI is a force multiplier. Learn to use the major models (ChatGPT, Claude, Gemini) fluently for design, code, research and writing — and integrate them into your daily workflow.",
    status: "enrolling",
    category: "Business",
    level: "Beginner",
    duration: "2 months",
    cohort: "January 2026",
    gradient: "from-[#0A66FF] via-[#0015FF] to-[#1E2147]",
    accent: "text-[#0015FF]",
    tools: ["ChatGPT", "Claude", "Cursor", "Midjourney"],
    instructors: ["Cyril", "Kampete", "Charles"],
    outcomes: [
      "Use ChatGPT / Claude / Gemini for daily knowledge work",
      "Prompt effectively for design, writing, code and research",
      "Build small AI-powered workflows (automations, agents)",
      "Spot when to use AI and when not to",
    ],
    modules: [
      { title: "Foundations", lessons: ["How LLMs work", "Strengths & limits"] },
      { title: "Prompting", lessons: ["Patterns", "Chain-of-thought", "System prompts"] },
      { title: "AI for design", lessons: ["Brainstorming", "Critique", "Image gen"] },
      { title: "AI for code", lessons: ["Cursor", "Reading code", "Refactoring"] },
      { title: "Workflows & agents", lessons: ["Automations", "Chained tasks"] },
      { title: "Capstone", lessons: ["Ship an AI-powered workflow"] },
    ],
    forYou: [
      { title: "Knowledge workers", desc: "10x your daily output using AI fluently." },
      { title: "Designers / developers", desc: "Integrate AI into your craft instead of fearing it." },
      { title: "Founders", desc: "Punch above your weight with a small team + AI." },
    ],
    mentor: {
      name: "Cyril",
      title: "AI Strategist & Builder",
      bio: "Lead AI Fluency instructor. Co-taught with Kampete and Charles. The team uses these tools every day in their own work.",
      tags: ["LLMs", "Prompting", "Automations"],
    },
    priceOneTime: "120,000 XAF",
    priceMonthly: "45,000 XAF/mo",
  },

  {
    slug: "brand-identity-and-strategy",
    name: "Brand Identity & Strategy",
    short: "Build memorable brands — strategy, identity and visual systems.",
    tagline: "Brands that feel inevitable.",
    description:
      "From positioning to logo systems, learn how to build brands that feel inevitable. Combine strategic thinking with disciplined visual craft.",
    status: "enrolling",
    category: "Design",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#FFB45A] via-[#FF7A45] to-[#B5235D]",
    accent: "text-[#B5235D]",
    tools: ["Figma", "Illustrator", "Notion"],
    instructors: ["Emma"],
    outcomes: [
      "Lead a brand strategy engagement from research to delivery",
      "Craft logo systems, type stacks and colour systems with confidence",
      "Build complete brand guidelines that creative teams can use",
      "Price and pitch brand projects to serious clients",
    ],
    modules: [
      { title: "Brand thinking", lessons: ["Positioning", "Audience"] },
      { title: "Strategy frameworks", lessons: ["Promise", "Values"] },
      { title: "Visual identity", lessons: ["Logos", "Type", "Colour"] },
      { title: "Brand systems", lessons: ["Tokens", "Templates"] },
      { title: "Guidelines", lessons: ["Documentation"] },
      { title: "Capstone", lessons: ["Real brand", "Pitch"] },
    ],
    forYou: [
      { title: "Designers", desc: "Add brand strategy to your service offer." },
      { title: "Marketers", desc: "Understand the design half of the table." },
      { title: "Founders", desc: "Build a serious brand from day one." },
    ],
    mentor: {
      name: "Emma",
      title: "Brand Strategist & Creative Director",
      bio: "Instructor for Brand Identity & Strategy. Builds identity systems for African fintech, lifestyle and media brands.",
      tags: ["Brand", "Strategy", "Identity"],
    },
    priceOneTime: "175,000 XAF",
    priceMonthly: "65,000 XAF/mo",
  },

  {
    slug: "mobile-dev-with-ai",
    name: "Mobile Dev with AI",
    short: "Ship mobile apps using AI as your pair programmer.",
    tagline: "Native-quality apps without years of Swift.",
    description:
      "Design and ship real mobile apps to the App Store and Google Play — using a modern stack and AI as your daily pair programmer.",
    status: "enrolling",
    category: "Development",
    level: "Intermediate",
    duration: "4 months",
    cohort: "January 2026",
    gradient: "from-[#0A66FF] via-[#0015FF] to-[#1E2147]",
    accent: "text-[#0015FF]",
    tools: ["Flutter", "Cursor", "Firebase", "Figma"],
    instructors: ["Kampete"],
    outcomes: [
      "Build complete mobile apps with auth, payments and chat",
      "Use AI tools (Cursor, Claude) to write and debug code daily",
      "Use Firebase as a backend with security rules",
      "Publish to App Store and Google Play",
    ],
    modules: [
      { title: "Setup & basics", lessons: ["Tooling", "Widgets", "Layout"] },
      { title: "State & logic", lessons: ["State management", "Actions"] },
      { title: "Firebase backend", lessons: ["Auth", "Firestore", "Storage"] },
      { title: "AI pair programming", lessons: ["Cursor workflow", "Prompting code"] },
      { title: "APIs & integrations", lessons: ["REST", "Webhooks", "Payments"] },
      { title: "Publishing", lessons: ["TestFlight", "Play Console"] },
      { title: "Capstone", lessons: ["Ship a real app"] },
    ],
    forYou: [
      { title: "Aspiring app builders", desc: "Skip years of native dev learning." },
      { title: "Founders", desc: "Prototype and ship your mobile MVP." },
      { title: "Web devs", desc: "Expand into mobile without learning Swift." },
    ],
    mentor: {
      name: "Kampete",
      title: "Mobile developer & AI builder",
      bio: "Instructor for Mobile Dev with AI. Builds Flutter apps with AI as a daily pair programmer.",
      tags: ["Flutter", "Firebase", "AI tools"],
    },
    priceOneTime: "200,000 XAF",
    priceMonthly: "70,000 XAF/mo",
  },

  {
    slug: "seo-fundamentals",
    name: "SEO Fundamentals",
    short: "Get found on Google. Rank pages that bring real business.",
    tagline: "The compounding skill every digital business needs.",
    description:
      "Practical SEO for the modern web. Keyword research, on-page, technical, content strategy and link building — taught with African market case studies.",
    status: "enrolling",
    category: "Marketing",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#FFC107] via-[#FF7A45] to-[#B5235D]",
    accent: "text-[#B5235D]",
    tools: ["Search Console", "Ahrefs", "Surfer", "Notion"],
    instructors: ["Henry", "Perry"],
    outcomes: [
      "Build a complete keyword research and content strategy",
      "Master on-page SEO and technical audits",
      "Set up Google Search Console and Analytics correctly",
      "Run authoritative link-building campaigns",
      "Sell SEO retainers to local businesses",
    ],
    modules: [
      { title: "SEO foundations", lessons: ["How search works", "Intent"] },
      { title: "Keyword research", lessons: ["Tools", "Clustering"] },
      { title: "On-page SEO", lessons: ["Titles", "Schema"] },
      { title: "Technical SEO", lessons: ["Crawling", "Core Web Vitals"] },
      { title: "Content strategy", lessons: ["Topic clusters", "Briefs"] },
      { title: "Link building", lessons: ["Outreach", "Digital PR"] },
      { title: "Capstone", lessons: ["Live client audit"] },
    ],
    forYou: [
      { title: "Content writers", desc: "Pair your craft with the data of SEO." },
      { title: "Web designers", desc: "Sell SEO add-ons to every website you ship." },
      { title: "Founders", desc: "Own a sustainable channel for inbound." },
    ],
    mentor: {
      name: "Henry",
      title: "SEO Consultant · 7+ years",
      bio: "Lead SEO Fundamentals instructor. Co-taught with Perry. Both have helped African SaaS and ecommerce brands rank for high-intent terms.",
      tags: ["SEO", "WordPress", "Content"],
    },
    priceOneTime: "150,000 XAF",
    priceMonthly: "55,000 XAF/mo",
  },
];

export function getCourse(slug: string) {
  return COURSES.find((c) => c.slug === slug);
}

export const BUNDLES = [
  {
    slug: "web-ignite-career",
    name: "Web Ignite Career",
    tagline: "For anyone wanting to design and launch websites professionally.",
    includes: ["UI/UX", "WordPress", "SEO Fundamentals"],
    saves: "Save 15% versus buying separately",
  },
  {
    slug: "digital-brand-specialist",
    name: "Digital Brand Specialist",
    tagline: "For creative professionals and aspiring brand consultants.",
    includes: ["Brand Identity & Strategy", "Graphic Design", "UI/UX"],
    saves: "Save 15% versus buying separately",
  },
  {
    slug: "ai-builder",
    name: "AI Builder",
    tagline: "For founders shipping AI-powered products end to end.",
    includes: ["AI Fluency", "Mobile Dev with AI", "UI/UX"],
    saves: "Save 15% versus buying separately",
  },
];
