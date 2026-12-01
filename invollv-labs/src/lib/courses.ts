export type CourseStatus = "enrolling" | "coming-soon";
export type CourseCategory = "Design" | "Development" | "Marketing" | "Business" | "Data";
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
  /** Instructor names, supports multiple per course. */
  instructors: string[];
  mentor: {
    name: string;
    title: string;
    bio: string;
    tags: string[];
  };
  price: string;
  image: string;
};

/** Flat tuition for every Invollv Labs course. */
export const COURSE_PRICE = "70,000 XAF";

export const COURSES: Course[] = [
  {
    slug: "ui-ux",
    name: "UI/UX Design",
    short: "Design digital products users love, wireframe to polished UI.",
    tagline: "From research to ship-ready interfaces.",
    description:
      "Hands-on training that takes you from zero to portfolio-ready product designer. 8 weeks, 3 classes per week, 2.5 hours per class, 60 hours total. Every concept is taught through real projects and reviewed by working designers.",
    status: "enrolling",
    category: "Design",
    level: "Beginner",
    duration: "8 weeks",
    cohort: "July 2026",
    gradient: "from-[#0015FF] via-[#4B5BFF] to-[#8A95FF]",
    accent: "text-[#0015FF]",
    tools: ["Figma", "FigJam", "Notion", "Maze"],
    instructors: ["Fresh", "Dre", "Emma"],
    outcomes: [
      "Understand the difference between UI and UX",
      "Conduct basic user research and define user needs",
      "Design wireframes, mockups, and interactive prototypes",
      "Use Figma confidently for real product design",
      "Build a simple, reusable design system",
      "Present a portfolio-ready UI/UX case study",
    ],
    modules: [
      {
        title: "Introduction to UI/UX & Figma",
        lessons: [
          "What UI/UX really means, UI vs UX, design thinking, product team roles",
          "Figma interface tour, frames, shapes, pages, layers, groups",
          "Text, color, stroke, auto layout intro, constraints & alignment",
        ],
      },
      {
        title: "User Research & Information Architecture",
        lessons: [
          "Understanding the user, personas & empathy mapping",
          "User journeys, user flows & task analysis",
          "Information architecture, sitemaps & content hierarchy",
        ],
      },
      {
        title: "Wireframing",
        lessons: [
          "Wireframing principles, low-fi vs high-fi",
          "Building wireframes in Figma & reusing elements",
          "Grids, spacing, alignment, mobile vs desktop layouts",
        ],
      },
      {
        title: "Visual Design Fundamentals",
        lessons: [
          "Typography in UI, type scale & pairing",
          "Color theory for interfaces, accessibility & contrast",
          "Visual hierarchy, buttons, forms, and input states",
        ],
      },
      {
        title: "Components & Design Systems",
        lessons: [
          "Components in Figma, instances and overrides",
          "Variants and properties, building flexible components",
          "Styles: color, text, effects, putting together a mini design system",
        ],
      },
      {
        title: "High-Fidelity UI Design",
        lessons: [
          "Designing mobile UI screens, common mobile patterns",
          "Designing web/dashboard UI, responsive thinking",
          "Icons, images, illustrations, polish and consistency",
        ],
      },
      {
        title: "Prototyping & Testing",
        lessons: [
          "Prototyping basics in Figma, connections and triggers",
          "Smart animate & micro-interactions",
          "Quick user testing, gathering and applying feedback",
        ],
      },
      {
        title: "Handoff & Final Presentation",
        lessons: [
          "Design handoff, Dev mode, specs, exporting assets",
          "Building the case study & presentation rehearsal",
          "Final defense and critique, portfolio-ready deliverable",
        ],
      },
    ],
    forYou: [
      { title: "Complete beginners", desc: "No prior design experience needed, we start at zero." },
      { title: "Students & graduates", desc: "Build a portfolio that gets you hired before you finish school." },
      { title: "Entrepreneurs", desc: "Stop hiring designers, design your own product from scratch." },
      { title: "Developers crossing over", desc: "Add a strong UI/UX layer to your existing technical skills." },
    ],
    mentor: {
      name: "Fresh",
      title: "Senior Product Designer",
      bio: "Lead UI/UX instructor. Brings live client work into every session, supported by Dre and Emma.",
      tags: ["Figma", "UX Research", "Design Systems", "Prototyping"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1611784728558-6a7645e72976?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "wordpress",
    name: "WordPress",
    short:
      "Build, rank and maintain professional WordPress sites for real clients.",
    tagline: "The web platform that pays rent for African builders.",
    description:
      "Most of the African web runs on WordPress, and the sites that earn rank on Google. Learn to design, build, optimise, rank and maintain WordPress sites that clients pay for, year after year. SEO fundamentals are baked into every module, not bolted on at the end.",
    status: "enrolling",
    category: "Development",
    level: "Beginner",
    duration: "8 weeks",
    cohort: "July 2026",
    gradient: "from-[#0F6E56] via-[#1E9E7A] to-[#7BD2B2]",
    accent: "text-[#0F6E56]",
    tools: [
      "WordPress",
      "Elementor",
      "WooCommerce",
      "Yoast",
      "Search Console",
      "Ahrefs",
    ],
    instructors: ["Henry", "Perry", "Yann"],
    outcomes: [
      "Set up and configure WordPress on any hosting",
      "Build custom layouts with Elementor and block themes",
      "Launch ecommerce stores with WooCommerce",
      "Run keyword research and ship on-page SEO that ranks",
      "Audit and fix technical SEO across a client site",
      "Plan, brief and ship topic-cluster content strategies",
      "Secure, back up and maintain client sites",
      "Sell builds plus SEO retainers as one recurring offer",
    ],
    modules: [
      {
        title: "WordPress core",
        lessons: [
          "Hosting, install, configuration",
          "Themes, child themes, block themes",
          "Plugin landscape, what to use and what to avoid",
        ],
      },
      {
        title: "Page building",
        lessons: [
          "Elementor in depth",
          "Block editor and block themes",
          "Designing for conversion, not just looks",
        ],
      },
      {
        title: "SEO foundations & keyword research",
        lessons: [
          "How search actually works in 2026",
          "Search intent, mapping keywords to pages",
          "Keyword research and clustering with Ahrefs and Search Console",
        ],
      },
      {
        title: "On-page & technical SEO",
        lessons: [
          "Titles, meta, headings, schema",
          "Site architecture, internal linking, crawl budget",
          "Core Web Vitals, speed and accessibility",
        ],
      },
      {
        title: "Content strategy & link building",
        lessons: [
          "Topic clusters, briefs and editorial workflow",
          "Outreach and digital PR for African brands",
          "Tracking rankings, traffic and revenue impact",
        ],
      },
      {
        title: "WooCommerce",
        lessons: [
          "Products, variants, checkout",
          "Payments, including Mobile Money and Stripe",
          "Shop SEO, schema and category architecture",
        ],
      },
      {
        title: "Security, maintenance & retainers",
        lessons: [
          "Hardening, backups and recovery",
          "UpdraftPlus, monitoring and uptime",
          "Pricing and pitching a build plus SEO retainer",
        ],
      },
      {
        title: "Capstone",
        lessons: [
          "Live client site, build and rank",
          "SEO audit deliverable",
          "Hand-off documentation and training",
        ],
      },
    ],
    forYou: [
      {
        title: "Freelance web pros",
        desc: "Earn from WordPress builds and monthly SEO retainers as a single offer.",
      },
      {
        title: "SME owners",
        desc: "Run and rank your own site without an agency on retainer.",
      },
      {
        title: "Marketers",
        desc: "Launch, optimise and rank landing pages without waiting on devs.",
      },
      {
        title: "Content writers",
        desc: "Pair your craft with the data of SEO and sell strategy, not words.",
      },
    ],
    mentor: {
      name: "Henry",
      title: "Senior WordPress Developer",
      bio: "Lead WordPress instructor. Co-taught with Perry and Yann, three working pros who build, rank and maintain sites for African brands.",
      tags: ["WordPress", "SEO", "Content", "Maintenance"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "graphic-design",
    name: "Graphic Design",
    short: "Visual fundamentals, type, colour, layout, composition.",
    tagline: "The visual craft that underpins everything.",
    description:
      "Master the visual fundamentals every designer needs, typography, colour, composition, layout, and the tools to execute. 8 weeks, 3 classes per week, 2.5 hours per class, 60 hours total.",
    status: "enrolling",
    category: "Design",
    level: "Beginner",
    duration: "8 weeks",
    cohort: "July 2026",
    gradient: "from-[#FFB45A] via-[#FF7A45] to-[#B5235D]",
    accent: "text-[#B5235D]",
    tools: ["Figma", "Photoshop", "Illustrator"],
    instructors: ["Emma", "Yann", "Dre"],
    outcomes: [
      "Understand the core principles of graphic design",
      "Work confidently with industry tools",
      "Apply typography, color, and layout effectively",
      "Design social media, print, and brand pieces",
      "Prepare files for digital and print delivery",
      "Build a starter graphic design portfolio",
    ],
    modules: [
      {
        title: "Foundations of Graphic Design",
        lessons: [
          "What graphic design is, brand, editorial, digital, print",
          "Elements of design, line, shape, form, texture, space, visual weight",
          "Principles of design, balance, contrast, hierarchy, repetition",
        ],
      },
      {
        title: "Tools & Workspace",
        lessons: [
          "Vector vs raster, file formats and when to use them",
          "Workspace, tools, shortcuts, shapes and the pen tool",
          "Layers, masks, groups, exporting for web and print",
        ],
      },
      {
        title: "Typography",
        lessons: [
          "Typography basics, anatomy of type, font categories",
          "Pairing fonts, type hierarchy and rhythm",
          "Typography in layouts, common typographic mistakes",
        ],
      },
      {
        title: "Color",
        lessons: [
          "Color theory basics, RGB and CMYK",
          "Color psychology, building color palettes",
          "Color in branding & emotion, accessibility and contrast",
        ],
      },
      {
        title: "Layout & Composition",
        lessons: [
          "Grids, columns, alignment, consistency",
          "Visual hierarchy, focal points and reading flow",
          "White space and balance, composing a strong layout",
        ],
      },
      {
        title: "Common Design Pieces",
        lessons: [
          "Social media design, posts, stories, banners",
          "Flyer and poster design, sizing and bleed basics",
          "Logo basics and business cards, consistent visuals",
        ],
      },
      {
        title: "Brand & Print Preparation",
        lessons: [
          "Brand identity basics, building a mini brand kit",
          "Print preparation, CMYK, bleed, resolution",
          "Mockups and presentation, showing work professionally",
        ],
      },
      {
        title: "Intro to Brand Strategy",
        lessons: [
          "Brand vs logo vs identity, what brand strategy really is",
          "Positioning basics, audience, competitors and brand personality",
          "Translating strategy into a simple visual identity direction",
        ],
      },
      {
        title: "Portfolio & Final Presentation",
        lessons: [
          "Building a starter portfolio, selecting and organizing work",
          "Project refinement & presentation rehearsal",
          "Final presentation and critique, mini portfolio with 5+ pieces",
        ],
      },
    ],
    forYou: [
      { title: "Aspiring designers", desc: "Start with the visual fundamentals every designer needs." },
      { title: "Marketers", desc: "Make polished assets without waiting on a designer." },
      { title: "Entrepreneurs", desc: "Brand your product visually from day one." },
    ],
    mentor: {
      name: "Emma",
      title: "Graphic Designer & Brand Lead",
      bio: "Lead graphic design instructor. Co-taught with Yann and Dre. All three ship visual work for African brands and startups.",
      tags: ["Graphic Design", "Typography", "Layout"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "video-editing",
    name: "Video Editing",
    short: "Cut, colour and ship short-form and long-form video.",
    tagline: "The visual storytelling skill clients want now.",
    description:
      "Learn the craft of video editing, story structure, pacing, colour, sound, using CapCut and Premiere Pro. 8 weeks, 3 classes per week, 2.5 hours per class, 60 hours total. Output: portfolio reel + monetisable skill.",
    status: "enrolling",
    category: "Design",
    level: "Beginner",
    duration: "8 weeks",
    cohort: "July 2026",
    gradient: "from-[#3D1F0F] via-[#7A3A14] to-[#FFB45A]",
    accent: "text-[#FF7A45]",
    tools: ["CapCut", "Premiere Pro"],
    instructors: ["Dre", "Kampete"],
    outcomes: [
      "Understand the fundamentals of video editing",
      "Edit confidently in CapCut for short-form and long-form content",
      "Work with cuts, transitions, audio, text, and effects",
      "Get comfortable with the Premiere Pro workspace",
      "Perform basic color and audio adjustments in Premiere Pro",
      "Export videos correctly for different platforms",
    ],
    modules: [
      {
        title: "Foundations & Getting Started with CapCut",
        lessons: [
          "Intro to video editing, types of edits & the editing workflow",
          "CapCut interface tour (mobile and desktop), project setup & importing media",
          "Timeline navigation, playback, zoom, basic shortcuts",
        ],
      },
      {
        title: "Core Editing in CapCut",
        lessons: [
          "Cuts, trims, splits, editing to the beat",
          "Transitions, when to use and when to avoid them",
          "Speed adjustments, slow motion, speed ramps, freeze frames",
        ],
      },
      {
        title: "Audio & Music",
        lessons: [
          "Adding music and sound effects, royalty-free audio sources",
          "Audio sync, ducking, fades, balancing voice and music",
          "Voice-overs and basic audio cleanup",
        ],
      },
      {
        title: "Text, Effects & Style",
        lessons: [
          "Text and captions, animated text and titles",
          "Filters, effects, overlays",
          "Stickers, emojis & trends in short-form",
        ],
      },
      {
        title: "Color, Motion & Export in CapCut",
        lessons: [
          "Color correction and grading basics",
          "Keyframes, simple motion and animations",
          "Export settings, YouTube, TikTok, Instagram sizes",
        ],
      },
      {
        title: "Intro to Premiere Pro",
        lessons: [
          "Premiere Pro interface, panels, workspaces, layout",
          "Project setup, importing and organizing media",
          "Timeline basics, cuts and trims in Premiere",
        ],
      },
      {
        title: "Premiere Pro Essentials",
        lessons: [
          "Transitions and effects, using the Effects panel",
          "Audio in Premiere, levels, fades, basic mixing",
          "Titles and graphics, Essential Graphics panel",
        ],
      },
      {
        title: "Color, Export & Final",
        lessons: [
          "Basic color correction in Premiere, Lumetri Color basics",
          "Export settings and delivery, file formats and platform presets",
          "Final presentation and critique, personal showreel",
        ],
      },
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
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "ai-fluency",
    name: "AI Fluency",
    short: "Use AI tools fluently for design, code, writing and research.",
    tagline: "The new literacy, for builders.",
    description:
      "Take yourself from zero experience to confidently using AI tools to write code, build projects, and work smarter with technology, even if you've never written a line of code before. 8 weeks, beginner-friendly, hands-on and project-based.",
    status: "enrolling",
    category: "Business",
    level: "Beginner",
    duration: "8 weeks",
    cohort: "July 2026",
    gradient: "from-[#0A66FF] via-[#0015FF] to-[#1E2147]",
    accent: "text-[#0015FF]",
    tools: ["ChatGPT", "Claude", "Cursor", "Replit"],
    instructors: ["Cyril", "Kampete", "Charles"],
    outcomes: [
      "Understand what AI tools are and how to use them with confidence",
      "Write and fix code by having conversations with AI assistants",
      "Build your own website, apps, and automations from scratch",
      "Know how to ask AI the right questions to get the best results",
      "Use no-code and low-code AI tools to create projects fast",
      "Walk away with a portfolio of projects you built yourself",
    ],
    modules: [
      {
        title: "Welcome to AI, Your New Superpower",
        lessons: [
          "What is AI and why should you care? (explained simply)",
          "Meet the tools: Claude, ChatGPT, Gemini, and what each does best",
          "Setting up your workspace (VS Code, browser tools, accounts)",
          "Project: an AI-built personal 'About Me' webpage",
        ],
      },
      {
        title: "Talking to AI Like a Pro",
        lessons: [
          "Why the way you ask matters, good prompts vs bad prompts",
          "Simple frameworks: be clear, give context, show examples",
          "How to fix AI mistakes and ask better follow-up questions",
          "Project: a personal prompt cheat sheet with 15 tested prompts",
        ],
      },
      {
        title: "Building Websites with AI Help",
        lessons: [
          "HTML, CSS, JavaScript basics, simplified",
          "Using AI to write, style, and fix your web pages",
          "Making your site look good on phones and desktops",
          "Project: build and publish a portfolio website on GitHub Pages",
        ],
      },
      {
        title: "Automating Tasks with Python & AI",
        lessons: [
          "Python, why it's beginner-friendly",
          "Writing your first Python script with AI as guide",
          "Automating simple tasks, renaming files, organizing data",
          "Project: a Python script that automates a boring daily task",
        ],
      },
      {
        title: "Building Apps Without Writing Much Code",
        lessons: [
          "No-code / low-code tools, Bolt, v0, Lovable, Replit",
          "Turning an idea into a working app in one sitting",
          "When to use no-code vs when to write code yourself",
          "Project: a working mini-app for a real problem you care about",
        ],
      },
      {
        title: "Connecting AI to the Real World (APIs)",
        lessons: [
          "What is an API?, explained simply",
          "Using AI APIs to add smart features to your projects",
          "Building a simple chatbot powered by Claude or ChatGPT",
          "Project: a custom AI chatbot for a topic you choose",
        ],
      },
      {
        title: "Working with Data & Creating Visuals",
        lessons: [
          "Using AI to understand and clean messy data",
          "Turning spreadsheets into charts and visual dashboards",
          "Asking AI to find patterns and insights",
          "Project: a visual dashboard from a real-world dataset",
        ],
      },
      {
        title: "Web & Mobile App Development with AI",
        lessons: [
          "From idea to product, thinking like an app builder",
          "Building responsive websites with AI assistance",
          "Shipping a simple mobile app using AI tools",
          "Project: a working web or mobile app you build with AI",
        ],
      },
      {
        title: "Your Final Project & What Comes Next",
        lessons: [
          "Plan, build, and polish a complete project with AI",
          "Putting your best work into a shareable portfolio",
          "Using AI to improve your resume and prep for interviews",
          "Final project presentation + certificate",
        ],
      },
    ],
    forYou: [
      { title: "Complete beginners", desc: "No coding background needed, just a laptop and willingness to learn." },
      { title: "Career changers", desc: "Use AI to ramp into tech faster than you thought possible." },
      { title: "Entrepreneurs & creatives", desc: "Build websites, apps and automations yourself, with AI as your team." },
    ],
    mentor: {
      name: "Cyril",
      title: "AI Strategist & Builder",
      bio: "Lead AI Fluency instructor. Co-taught with Kampete and Charles. The team uses these tools every day in their own work.",
      tags: ["LLMs", "Prompting", "Automations"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1693068937415-9d4fda1da10b?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "brand-identity-and-strategy",
    name: "Brand Identity & Strategy",
    short: "Build memorable brands, strategy, identity and visual systems.",
    tagline: "Brands that feel inevitable.",
    description:
      "From positioning to logo systems, learn how to build brands that feel inevitable. 8 weeks, 3 classes per week, 2.5 hours per class, 60 hours total. Combine strategic thinking with disciplined visual craft. The fundamentals of this course are now introduced inside the Graphic Design programme.",
    status: "coming-soon",
    category: "Design",
    level: "Beginner",
    duration: "8 weeks",
    cohort: "July 2026",
    gradient: "from-[#FFB45A] via-[#FF7A45] to-[#B5235D]",
    accent: "text-[#B5235D]",
    tools: ["Figma", "Illustrator", "Notion"],
    instructors: ["Emma", "Dre"],
    outcomes: [
      "Understand professional brand strategy fundamentals",
      "Build visual identity systems",
      "Design logos with purpose",
      "Develop complete brand guidelines",
      "Present a professional identity project for portfolio use",
    ],
    modules: [
      {
        title: "Brand Foundations & Strategy",
        lessons: [
          "Introduction to brand identity, brand vs logo vs identity",
          "Brand discovery & research, audience, competitors, positioning",
          "Brand strategy, mission, vision, values, personality, positioning",
        ],
      },
      {
        title: "Visual Direction",
        lessons: [
          "Mood boarding & creative direction",
          "Brand archetypes & visual language",
          "Sketching concepts, 20+ logo sketches",
        ],
      },
      {
        title: "Logo Design",
        lessons: [
          "Logo principles",
          "Digital logo construction, vector refinement",
          "Logo variations, primary, secondary, icon mark, responsive",
        ],
      },
      {
        title: "Typography & Color Systems",
        lessons: [
          "Typography systems",
          "Color psychology",
          "Building visual consistency, style system",
        ],
      },
      {
        title: "Brand Assets",
        lessons: [
          "Patterns & supporting graphics",
          "Iconography",
          "Photography direction",
        ],
      },
      {
        title: "Brand Application",
        lessons: [
          "Business collateral",
          "Social media brand applications",
          "Packaging / digital touchpoints, mockups",
        ],
      },
      {
        title: "Brand Guidelines",
        lessons: [
          "Structure of professional brand books",
          "Usage rules",
          "Laying out the brand guideline document",
        ],
      },
      {
        title: "Final Presentation",
        lessons: [
          "Project refinement",
          "Presentation rehearsal",
          "Final defense & critique, portfolio-ready Behance-style presentation",
        ],
      },
    ],
    forYou: [
      { title: "Designers", desc: "Add brand strategy to your service offer." },
      { title: "Marketers", desc: "Understand the design half of the table." },
      { title: "Founders", desc: "Build a serious brand from day one." },
    ],
    mentor: {
      name: "Emma",
      title: "Brand Strategist & Creative Director",
      bio: "Instructor for Brand Identity & Strategy. Co-taught with Dre. They build identity systems for African fintech, lifestyle and media brands.",
      tags: ["Brand", "Strategy", "Identity"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1635350736475-c8cef4b21906?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "mobile-dev-with-ai",
    name: "Mobile Dev with AI",
    short: "Ship mobile apps using AI as your pair programmer.",
    tagline: "Native-quality apps without years of Swift.",
    description:
      "Build mobile applications using an AI-first approach while maintaining strong foundations in product thinking, system design, and application architecture. 8 weeks, 3 classes per week, 2.5 hours per class, 24 sessions total. Ship 2 production-level mobile apps. The fundamentals of web and mobile app development are now introduced inside the AI Fluency programme.",
    status: "coming-soon",
    category: "Development",
    level: "Intermediate",
    duration: "8 weeks",
    cohort: "July 2026",
    gradient: "from-[#0A66FF] via-[#0015FF] to-[#1E2147]",
    accent: "text-[#0015FF]",
    tools: ["Cursor", "Claude", "Figma", "Firebase"],
    instructors: ["Kampete"],
    outcomes: [
      "Build 2 production-level mobile applications",
      "Understand mobile app architecture and system design",
      "Apply AI tools strategically",
      "Implement clean UI/UX and data flow",
      "Gain confidence in shipping real applications",
    ],
    modules: [
      {
        title: "Foundations & Product Thinking",
        lessons: [
          "Modern mobile development landscape",
          "Product design for mobile apps",
          "Introduction to app architecture",
        ],
      },
      {
        title: "UI Systems & Design",
        lessons: [
          "UI/UX fundamentals",
          "AI-assisted UI design",
          "UI to code & component structure",
        ],
      },
      {
        title: "State, Logic & Data Flow",
        lessons: [
          "State management",
          "Logic layer design",
          "Data layer",
        ],
      },
      {
        title: "APIs & External Data",
        lessons: [
          "API integration",
          "Async UX design",
          "Project 1, API-based app",
        ],
      },
      {
        title: "AI Integration",
        lessons: [
          "AI features in apps",
          "Advanced prompt engineering",
          "Project 2, AI-powered app",
        ],
      },
      {
        title: "Performance & Deployment",
        lessons: [
          "Performance optimization",
          "Deployment basics",
          "Final project & demo",
        ],
      },
    ],
    forYou: [
      { title: "Aspiring app builders", desc: "Skip years of native dev learning." },
      { title: "Founders", desc: "Prototype and ship your mobile MVP." },
      { title: "Web devs", desc: "Expand into mobile without learning Swift." },
    ],
    mentor: {
      name: "Kampete",
      title: "Mobile developer & AI builder",
      bio: "Instructor for Mobile Dev with AI. Builds AI-first apps with Cursor and Claude as daily pair programmers.",
      tags: ["AI tools", "Mobile", "Architecture"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
  },

  /* ─────────────────────────────────────────────────────────────────────
   * COMING SOON, announced but not yet open for enrollment.
   * Outlines are intentionally light; we'll deepen them as we get closer
   * to launching each cohort.
   * ──────────────────────────────────────────────────────────────────── */

  {
    slug: "seo-masterclass",
    name: "SEO Masterclass",
    short: "Advanced SEO, technical audits, programmatic SEO, scaled content.",
    tagline: "For practitioners who already rank, and want to win the SERP.",
    description:
      "The advanced follow-up to the SEO work covered inside the WordPress course. Programmatic SEO, technical audits at scale, link strategy and content operations for businesses ranking in competitive niches.",
    status: "coming-soon",
    category: "Marketing",
    level: "Advanced",
    duration: "8 weeks",
    cohort: "TBA",
    gradient: "from-[#FFC107] via-[#FF7A45] to-[#B5235D]",
    accent: "text-[#B5235D]",
    tools: ["Ahrefs", "Screaming Frog", "GSC", "Surfer"],
    instructors: ["Henry"],
    outcomes: [
      "Run end-to-end technical SEO audits",
      "Design and ship programmatic SEO at scale",
      "Build authoritative link strategies in competitive niches",
      "Operate a content team with briefs, QA and reporting",
    ],
    modules: [
      { title: "Course outline", lessons: ["Detailed curriculum coming soon"] },
    ],
    forYou: [
      { title: "Working SEOs", desc: "You've shipped basic SEO and want to scale." },
      { title: "Content leads", desc: "You run a content team and want SEO discipline." },
    ],
    mentor: {
      name: "Henry",
      title: "SEO Consultant · 7+ years",
      bio: "Instructor for SEO Masterclass. African SaaS, ecommerce and publisher experience.",
      tags: ["SEO", "Content ops"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "data-analysis-python",
    name: "Data Analysis with Python",
    short: "Make sense of data, pandas, visualisation, real datasets.",
    tagline: "The analytical skill every product team is hiring for.",
    description:
      "Learn to load, clean, analyse and visualise data with Python. Hands-on with real African datasets and a portfolio of analysis case studies at the end.",
    status: "coming-soon",
    category: "Data",
    level: "Beginner",
    duration: "8 weeks",
    cohort: "TBA",
    gradient: "from-[#0F6E56] via-[#1E9E7A] to-[#7BD2B2]",
    accent: "text-[#0F6E56]",
    tools: ["Python", "Pandas", "Jupyter", "Matplotlib"],
    instructors: ["Charles"],
    outcomes: [
      "Load and clean messy real-world datasets in Python",
      "Run exploratory data analysis with pandas",
      "Produce clear, decision-grade charts and dashboards",
      "Ship 3 portfolio-grade analyses you can present in interviews",
    ],
    modules: [
      { title: "Course outline", lessons: ["Detailed curriculum coming soon"] },
    ],
    forYou: [
      { title: "Career switchers", desc: "Move into data without a maths degree." },
      { title: "Operators", desc: "Stop waiting on engineering for every question." },
    ],
    mentor: {
      name: "Charles",
      title: "Data Analyst & AI Educator",
      bio: "Instructor for Data Analysis with Python. Builds practical data workflows for African operators.",
      tags: ["Python", "Pandas", "Analytics"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "3d-motion-graphics",
    name: "3D Motion Graphics & Rendering",
    short: "Model, light, animate and render, 3D as a craft.",
    tagline: "The high-end visual skill brands pay premium for.",
    description:
      "From first cube to final render, learn 3D modelling, lighting, animation and rendering. Output: a polished motion reel that opens doors at agencies and brands.",
    status: "coming-soon",
    category: "Design",
    level: "Intermediate",
    duration: "8 weeks",
    cohort: "TBA",
    gradient: "from-[#1E2147] via-[#4B5BFF] to-[#8A95FF]",
    accent: "text-[#4B5BFF]",
    tools: ["Blender", "Cinema 4D", "After Effects", "Octane"],
    instructors: ["Dre"],
    outcomes: [
      "Model, texture and light 3D scenes from scratch",
      "Animate cameras, objects and characters",
      "Render and grade production-quality 3D motion",
      "Ship a 60-second showreel",
    ],
    modules: [
      { title: "Course outline", lessons: ["Detailed curriculum coming soon"] },
    ],
    forYou: [
      { title: "Motion designers", desc: "Add 3D to your existing 2D craft." },
      { title: "Visual generalists", desc: "Specialise in a premium-rate skill." },
    ],
    mentor: {
      name: "Dre",
      title: "Motion Designer",
      bio: "Instructor for 3D Motion Graphics. Cuts and animates for African brands and creators.",
      tags: ["Motion", "3D", "Rendering"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1633409361618-c73427e4e206?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "web-career-ignite",
    name: "Web Career Ignite",
    short: "The full web-pro track, design, build, rank and sell websites.",
    tagline: "From zero to a working web business in one programme.",
    description:
      "Our flagship cross-discipline track. Covers UI/UX and WordPress (with SEO built in) end-to-end with shared studio projects, business modules and a single capstone, designed to take you from beginner to working web professional.",
    status: "coming-soon",
    category: "Development",
    level: "Beginner",
    duration: "8 weeks",
    cohort: "TBA",
    gradient: "from-[#0F6E56] via-[#0015FF] to-[#4B5BFF]",
    accent: "text-[#0015FF]",
    tools: ["Figma", "WordPress", "Elementor", "Search Console"],
    instructors: ["Fresh", "Henry", "Perry"],
    outcomes: [
      "Design, build and rank professional websites end-to-end",
      "Sell builds + monthly retainers to local and international clients",
      "Operate as a self-sufficient web professional from day one",
      "Ship a 3-piece capstone portfolio",
    ],
    modules: [
      { title: "Course outline", lessons: ["Detailed curriculum coming soon"] },
    ],
    forYou: [
      { title: "Aspiring web pros", desc: "You want one path that takes you all the way." },
      { title: "Career changers", desc: "Move into a sellable digital craft fast." },
    ],
    mentor: {
      name: "Fresh",
      title: "Lead UX Mentor",
      bio: "Co-lead instructor for Web Career Ignite alongside Henry and Perry. Three working pros, one integrated track.",
      tags: ["UX", "Web", "Career"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "framer-masterclass",
    name: "Framer Masterclass",
    short: "Design and publish high-craft sites visually, no dev required.",
    tagline: "Beautiful, fast, animated sites, without writing code.",
    description:
      "Framer for designers. Build and ship interactive, animated marketing sites with real CMS, SEO and analytics, all visually. Portfolio-ready and client-ready.",
    status: "coming-soon",
    category: "Design",
    level: "Intermediate",
    duration: "8 weeks",
    cohort: "TBA",
    gradient: "from-[#0015FF] via-[#4B5BFF] to-[#8A95FF]",
    accent: "text-[#0015FF]",
    tools: ["Framer", "Figma"],
    instructors: ["Fresh"],
    outcomes: [
      "Design and ship complete marketing sites in Framer",
      "Build advanced interactions, transitions and CMS-driven pages",
      "Configure SEO, analytics and custom domains for clients",
      "Sell Framer builds to local and international clients",
    ],
    modules: [
      { title: "Course outline", lessons: ["Detailed curriculum coming soon"] },
    ],
    forYou: [
      { title: "Designers", desc: "Ship your designs as real, fast websites." },
      { title: "Freelancers", desc: "Add a premium-tier Framer offer to your services." },
    ],
    mentor: {
      name: "Fresh",
      title: "Senior Product Designer",
      bio: "Instructor for Framer Masterclass. Designs and ships interactive sites for SaaS clients.",
      tags: ["Framer", "Interaction", "Design"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1545665277-5937489579f2?auto=format&fit=crop&w=1200&q=80",
  },

  {
    slug: "webflow-masterclass",
    name: "Webflow Masterclass",
    short: "Design, build and launch high-converting Webflow sites.",
    tagline: "The visual web platform that pays serious money.",
    description:
      "Master Webflow as a working tool, layouts, CMS, ecommerce, animations, SEO and client hand-off. Sell Webflow builds + maintenance retainers to ambitious brands.",
    status: "coming-soon",
    category: "Development",
    level: "Intermediate",
    duration: "8 weeks",
    cohort: "TBA",
    gradient: "from-[#1E2147] via-[#4B5BFF] to-[#0A66FF]",
    accent: "text-[#0A66FF]",
    tools: ["Webflow", "Figma", "Finsweet"],
    instructors: ["Yann"],
    outcomes: [
      "Design and ship complete Webflow sites from scratch",
      "Build CMS-driven pages, ecommerce and complex interactions",
      "Configure SEO, hosting and client billing for retainers",
      "Sell Webflow builds to brands willing to pay premium",
    ],
    modules: [
      { title: "Course outline", lessons: ["Detailed curriculum coming soon"] },
    ],
    forYou: [
      { title: "Designers", desc: "Turn Figma comps into shipped sites without devs." },
      { title: "Freelancers", desc: "Move up-market with a premium Webflow offer." },
    ],
    mentor: {
      name: "Yann",
      title: "Webflow & WordPress Specialist",
      bio: "Instructor for Webflow Masterclass. Builds high-performance Webflow sites for African and global brands.",
      tags: ["Webflow", "CMS", "Performance"],
    },
    price: "70,000 XAF",
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1200&q=80",
  },
];

export function getCourse(slug: string) {
  return COURSES.find((c) => c.slug === slug);
}

/** Courses that are not yet open for enrollment. */
export const COMING_SOON_COURSES = COURSES.filter(
  (c) => c.status === "coming-soon"
);

/** Courses currently enrolling. */
export const ENROLLING_COURSES = COURSES.filter(
  (c) => c.status === "enrolling"
);
