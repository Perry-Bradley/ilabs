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
  gradient: string; // tailwind gradient classes used for thumbnail
  accent: string; // tailwind text color for accent
  tools: string[];
  outcomes: string[];
  modules: { title: string; lessons: string[] }[];
  forYou: { title: string; desc: string }[];
  mentor: {
    name: string;
    title: string;
    bio: string;
    tags: string[];
    bilingual?: boolean;
  };
  priceOneTime: string;
  priceMonthly: string;
};

export const COURSES: Course[] = [
  {
    slug: "figma-for-product-design",
    name: "Figma for Product Design",
    short: "Design digital products users love — wireframe to polished UI.",
    tagline: "Design digital products users love — from wireframe to polished UI.",
    description:
      "A complete, hands-on programme that takes you from zero to portfolio-ready product designer. Every concept is taught through real projects and reviewed by working designers.",
    status: "enrolling",
    category: "Design",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#0015FF] via-[#4B5BFF] to-[#8A95FF]",
    accent: "text-[#0015FF]",
    tools: ["Figma", "FigJam", "Notion", "Maze"],
    outcomes: [
      "Design complete app and website interfaces from scratch",
      "Create and maintain reusable design systems",
      "Conduct UX research and translate findings into design",
      "Build interactive prototypes to present to clients",
      "Collaborate on shared Figma files professionally",
      "Deliver and defend your design decisions with confidence",
      "Build 3–5 real portfolio pieces",
      "Charge clients professionally for design work",
    ],
    modules: [
      {
        title: "Figma fundamentals",
        lessons: ["Frames & layers", "Auto-layout", "Components & variants"],
      },
      {
        title: "UX foundations",
        lessons: ["User research", "Personas", "Journey mapping"],
      },
      {
        title: "Wireframing & IA",
        lessons: ["Low-fi sketches", "Information architecture", "User flows"],
      },
      {
        title: "High-fidelity UI",
        lessons: ["Visual hierarchy", "Typography systems", "Colour theory"],
      },
      {
        title: "Design systems",
        lessons: ["Tokens & primitives", "Component libraries", "Documentation"],
      },
      {
        title: "Prototyping & client work",
        lessons: ["Interactive prototypes", "Hand-off to devs", "Client presentation"],
      },
      {
        title: "Capstone & portfolio",
        lessons: ["Real client brief", "Portfolio polish", "Defence panel"],
      },
    ],
    forYou: [
      {
        title: "Complete beginners",
        desc: "No prior design or tech experience needed — we start at zero.",
      },
      {
        title: "Students & graduates",
        desc: "Build a portfolio that gets you hired before you finish school.",
      },
      {
        title: "Entrepreneurs",
        desc: "Stop hiring designers — build your own product from scratch.",
      },
      {
        title: "Developers crossing over",
        desc: "Add a strong UI/UX layer to your existing technical skills.",
      },
    ],
    mentor: {
      name: "Lead UX Mentor",
      title: "Senior Product Designer · Works with international clients",
      bio: "A working product designer who ships interfaces for SaaS startups and African fintechs. Brings live client work into every class.",
      tags: ["Figma", "UX Research", "Design Systems", "Prototyping"],
      bilingual: true,
    },
    priceOneTime: "150,000 XAF",
    priceMonthly: "55,000 XAF/mo",
  },
  {
    slug: "webflow-masterclass",
    name: "Webflow Masterclass",
    short: "Design, build and launch beautiful, performant websites without code.",
    tagline: "Design, build and launch beautiful, performant websites without code.",
    description:
      "Become the no-code web professional African brands are looking for. Master Webflow from grid up — layout, CMS, interactions, hosting and client handoff.",
    status: "enrolling",
    category: "Development",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#0A0A0F] via-[#1E2147] to-[#0015FF]",
    accent: "text-[#0015FF]",
    tools: ["Webflow", "Figma", "Finsweet", "Editor X"],
    outcomes: [
      "Translate any Figma design into a pixel-perfect Webflow site",
      "Build dynamic content collections with the Webflow CMS",
      "Craft scroll, hover and page-load interactions",
      "Set up SEO, redirects, analytics and forms properly",
      "Configure hosting, custom domains and client editor access",
      "Charge premium rates by delivering complete launch-ready sites",
    ],
    modules: [
      { title: "Webflow grid & layout", lessons: ["Box model", "Flexbox", "Grid"] },
      { title: "Components & symbols", lessons: ["Reusable patterns", "Variants"] },
      { title: "CMS collections", lessons: ["Blog setup", "Multi-reference"] },
      { title: "Interactions & animation", lessons: ["Scroll triggers", "Page load"] },
      { title: "SEO, forms & launch", lessons: ["On-page SEO", "Form handling"] },
      { title: "Hosting & client handoff", lessons: ["Domains", "Editor roles"] },
      { title: "Capstone build", lessons: ["Real client brief", "Defence panel"] },
    ],
    forYou: [
      { title: "Aspiring web designers", desc: "Build modern websites without writing code." },
      { title: "Freelancers", desc: "Offer end-to-end web services at premium rates." },
      { title: "Founders", desc: "Ship your own marketing site without an agency." },
      { title: "Designers", desc: "Bridge the gap between Figma and live websites." },
    ],
    mentor: {
      name: "Webflow Mentor",
      title: "Webflow professional · Brand design",
      bio: "Builds high-converting marketing sites for African brands and startups. Webflow Expert certified.",
      tags: ["Webflow", "Brand", "Framer", "CMS"],
      bilingual: true,
    },
    priceOneTime: "175,000 XAF",
    priceMonthly: "65,000 XAF/mo",
  },
  {
    slug: "framer-masterclass",
    name: "Framer Masterclass",
    short: "Ship animated, modern marketing sites at speed in Framer.",
    tagline: "Ship animated, modern marketing sites at speed in Framer.",
    description:
      "Framer is reshaping how creative teams launch websites. Learn the tool that's powering the next wave of design-led brands.",
    status: "enrolling",
    category: "Design",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#4B5BFF] via-[#8A95FF] to-[#C9CEFF]",
    accent: "text-[#0015FF]",
    tools: ["Framer", "Figma", "Spline"],
    outcomes: [
      "Design and ship complete marketing sites in Framer",
      "Master variants, breakpoints and component logic",
      "Build sophisticated animations and motion",
      "Integrate CMS, forms and third-party tools",
      "Launch with custom domains and SEO basics in place",
    ],
    modules: [
      { title: "Framer fundamentals", lessons: ["Canvas", "Stacks", "Components"] },
      { title: "Responsive design", lessons: ["Breakpoints", "Variants"] },
      { title: "Animation & motion", lessons: ["Transitions", "Scroll effects"] },
      { title: "CMS & forms", lessons: ["Collections", "Form handling"] },
      { title: "Launch", lessons: ["SEO", "Custom domains"] },
      { title: "Capstone", lessons: ["Real brief", "Portfolio site"] },
    ],
    forYou: [
      { title: "Modern designers", desc: "Ship Awwwards-quality sites in days, not weeks." },
      { title: "Startup founders", desc: "Get your idea online fast and iterate quickly." },
      { title: "Webflow users", desc: "Add Framer to your stack for richer animation." },
    ],
    mentor: {
      name: "Framer Mentor",
      title: "Senior product & marketing designer",
      bio: "Helps fast-moving startups ship beautiful marketing sites that convert.",
      tags: ["Framer", "Motion", "Brand"],
    },
    priceOneTime: "165,000 XAF",
    priceMonthly: "60,000 XAF/mo",
  },
  {
    slug: "brand-strategy",
    name: "Brand Strategy & Design",
    short: "Build memorable brands — strategy, identity and visual systems.",
    tagline: "Build memorable brands — strategy, identity and visual systems.",
    description:
      "From positioning to logo systems, learn how to build brands that feel inevitable. Combine strategic thinking with disciplined visual craft.",
    status: "coming-soon",
    category: "Design",
    level: "Beginner",
    duration: "4 months",
    cohort: "March 2026",
    gradient: "from-[#FFB45A] via-[#FF7A45] to-[#B5235D]",
    accent: "text-[#B5235D]",
    tools: ["Figma", "Illustrator", "Notion"],
    outcomes: [
      "Lead a full brand strategy engagement from research to delivery",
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
      name: "Brand Lead",
      title: "Brand strategist & creative director",
      bio: "Builds identity systems for ambitious African brands across fintech, lifestyle and media.",
      tags: ["Brand", "Strategy", "Identity"],
      bilingual: true,
    },
    priceOneTime: "200,000 XAF",
    priceMonthly: "70,000 XAF/mo",
  },
  {
    slug: "wordpress-masterclass",
    name: "WordPress Masterclass",
    short: "Build and maintain professional WordPress sites for real clients.",
    tagline: "Build and maintain professional WordPress sites for real clients.",
    description:
      "Most of the African web runs on WordPress. Learn to design, build, secure and maintain WordPress sites that clients will pay for, year after year.",
    status: "enrolling",
    category: "Development",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#0F6E56] via-[#1E9E7A] to-[#7BD2B2]",
    accent: "text-[#0F6E56]",
    tools: ["WordPress", "Elementor", "WooCommerce"],
    outcomes: [
      "Set up and configure WordPress on any hosting",
      "Build custom layouts with Elementor and block themes",
      "Launch ecommerce stores with WooCommerce",
      "Secure, back up and maintain client sites",
      "Build a retainer-based maintenance business",
    ],
    modules: [
      { title: "WordPress core", lessons: ["Install", "Themes", "Plugins"] },
      { title: "Page building", lessons: ["Elementor", "Blocks"] },
      { title: "WooCommerce", lessons: ["Products", "Checkout"] },
      { title: "Security & SEO", lessons: ["Hardening", "Yoast"] },
      { title: "Maintenance & backups", lessons: ["UpdraftPlus"] },
      { title: "Capstone", lessons: ["Client site", "Hand-off"] },
    ],
    forYou: [
      { title: "Freelance web pros", desc: "Earn from WordPress builds + retainers." },
      { title: "SME owners", desc: "Manage your own site without an agency." },
      { title: "Marketers", desc: "Launch and iterate on landing pages quickly." },
    ],
    mentor: {
      name: "WordPress Mentor",
      title: "Senior WordPress & WooCommerce dev",
      bio: "Has shipped over 80 WordPress sites for African and international clients.",
      tags: ["WordPress", "WooCommerce", "Maintenance"],
    },
    priceOneTime: "150,000 XAF",
    priceMonthly: "55,000 XAF/mo",
  },
  {
    slug: "seo-masterclass",
    name: "SEO Masterclass",
    short: "Get found on Google. Rank pages that bring real, recurring business.",
    tagline: "Get found on Google. Rank pages that bring real, recurring business.",
    description:
      "Practical SEO for the modern web. Keyword research, on-page, technical, content strategy and link building — taught with African market case studies.",
    status: "enrolling",
    category: "Marketing",
    level: "Beginner",
    duration: "3 months",
    cohort: "January 2026",
    gradient: "from-[#FFC107] via-[#FF7A45] to-[#B5235D]",
    accent: "text-[#B5235D]",
    tools: ["Google Search Console", "Ahrefs", "Surfer", "Notion"],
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
      name: "SEO Mentor",
      title: "SEO consultant · 7+ years",
      bio: "Has helped African SaaS and ecommerce brands rank for high-intent terms.",
      tags: ["SEO", "WordPress", "Content"],
    },
    priceOneTime: "150,000 XAF",
    priceMonthly: "55,000 XAF/mo",
  },
  {
    slug: "flutterflow",
    name: "Flutterflow Masterclass",
    short: "Build production-grade mobile apps visually, without writing native code.",
    tagline: "Build production-grade mobile apps visually, without writing native code.",
    description:
      "Design, build and ship real mobile apps to the App Store and Google Play — using Flutterflow's powerful visual builder.",
    status: "coming-soon",
    category: "Development",
    level: "Beginner",
    duration: "4 months",
    cohort: "April 2026",
    gradient: "from-[#0A66FF] via-[#0015FF] to-[#1E2147]",
    accent: "text-[#0015FF]",
    tools: ["Flutterflow", "Firebase", "Figma"],
    outcomes: [
      "Build complete mobile apps with authentication, payments and chat",
      "Use Firebase as a backend with security rules",
      "Connect REST APIs and third-party services",
      "Publish to App Store and Google Play",
    ],
    modules: [
      { title: "Flutterflow basics", lessons: ["Canvas", "Widgets"] },
      { title: "State & logic", lessons: ["Variables", "Actions"] },
      { title: "Firebase backend", lessons: ["Auth", "Firestore"] },
      { title: "APIs & integrations", lessons: ["REST", "Webhooks"] },
      { title: "Publishing", lessons: ["TestFlight", "Play Console"] },
      { title: "Capstone", lessons: ["Ship a real app"] },
    ],
    forYou: [
      { title: "Aspiring app builders", desc: "Skip years of native dev learning." },
      { title: "Founders", desc: "Prototype and ship your mobile MVP." },
      { title: "Web devs", desc: "Expand into mobile without learning Swift." },
    ],
    mentor: {
      name: "App Mentor",
      title: "Mobile dev & no-code specialist",
      bio: "Builds Flutterflow apps for African founders. Loves making mobile dev accessible.",
      tags: ["Flutterflow", "Firebase", "Mobile"],
    },
    priceOneTime: "200,000 XAF",
    priceMonthly: "70,000 XAF/mo",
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
    includes: ["Figma for Product Design", "Webflow Masterclass", "SEO Masterclass"],
    saves: "Save 15% versus buying separately",
  },
  {
    slug: "digital-brand-specialist",
    name: "Digital Brand Specialist",
    tagline: "For creative professionals and aspiring brand consultants.",
    includes: ["Brand Strategy & Design", "Figma for Product Design", "Framer Masterclass"],
    saves: "Save 15% versus buying separately",
  },
  {
    slug: "digital-mobile-entrepreneur",
    name: "Digital Mobile Entrepreneur",
    tagline: "For founders who want to build their own apps end to end.",
    includes: ["Figma for Product Design", "Flutterflow Masterclass", "Brand Strategy & Design"],
    saves: "Save 15% versus buying separately",
  },
];
