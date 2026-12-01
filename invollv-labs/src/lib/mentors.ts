export type MentorSocials = {
  /** Set real URLs as they become available. `#` is a placeholder. */
  linkedin?: string;
  x?: string;
  instagram?: string;
  website?: string;
  github?: string;
  behance?: string;
  dribbble?: string;
};

export type Mentor = {
  slug: string;
  name: string;
  role: string;
  image?: string;
  jobTitle?: string;
  subtitle?: string;
  /** Short bio for the card. */
  bio: string;
  /** Long-form bio paragraphs for the dedicated tutor page (SEO). */
  longBio: string[];
  tags: string[];
  gradient: string;
  socials: MentorSocials;
  /** Course slugs this mentor teaches. */
  courses: string[];
  /** Single-line teaching philosophy, used as a pull-quote on the bio page. */
  philosophy: string;
  /** 3 short principles describing how this mentor runs a cohort. */
  principles: { title: string; desc: string }[];
  /** One line on what the mentor is actively working on outside class. */
  currentlyShipping: string;
  /** Approx. years of professional experience for the stats row. */
  experienceYears: string;
};

/**
 * NOTE: socials default to `#` until the real URLs come in.
 * Long bios are starter content, replace as each mentor approves theirs.
 */
export const MENTORS: Mentor[] = [
  {
    slug: "henry",
    name: "Ashu Henry",
    role: "WordPress · SEO Masterclass",
    image: "/henry.png",
    jobTitle: "Software Developer",
    bio: "Senior WordPress developer and SEO practitioner. Ships sites + ranks them for African brands.",
    longBio: [
      "Henry is a senior WordPress developer and SEO consultant with 7+ years of experience designing, building and ranking sites for African SaaS, ecommerce and publisher brands.",
      "At Invollv Labs, Henry leads the WordPress programme, where SEO fundamentals are taught alongside the build craft. Students don't learn from textbooks: they audit real sites, rebuild real layouts and ship real SEO improvements that move real revenue.",
      "His philosophy: WordPress is a business, not a hobby. Every student leaves the programme able to win, ship and retain paying clients.",
    ],
    tags: ["WordPress", "SEO", "Content"],
    gradient: "from-[#0F6E56] to-[#7BD2B2]",
    socials: { linkedin: "#", x: "#", instagram: "#" },
    courses: ["wordpress", "seo-masterclass"],
    philosophy:
      "WordPress is a business, not a hobby. We teach the craft and the client work together.",
    principles: [
      { title: "Live briefs in class", desc: "Every week we work a real client problem, not a sandbox." },
      { title: "Ship before you polish", desc: "Get something live, then iterate. Perfectionism is the enemy of paying clients." },
      { title: "Own the long tail", desc: "Maintenance retainers compound. We design every build with retention in mind." },
    ],
    currentlyShipping:
      "Running SEO retainers for a handful of African SaaS and ecommerce clients.",
    experienceYears: "7+ yrs",
  },
  {
    slug: "perry",
    name: "Sepo Perry-Bradley",
    role: "WordPress",
    image: "/perry.png",
    jobTitle: "Software Developer",
    bio: "Builds and maintains WordPress sites for SMEs and runs SEO retainers in parallel.",
    longBio: [
      "Perry has spent years building and maintaining WordPress sites for African SMEs, NGOs and creators, often paired with SEO retainers that keep the work recurring.",
      "He co-teaches WordPress at Invollv Labs, focused on the operational side: securing sites, hardening them against attack, setting up backups and turning one-off builds into monthly revenue.",
      "His students come out with both technical fluency and a working business model.",
    ],
    tags: ["WordPress", "SEO", "Maintenance"],
    gradient: "from-[#0015FF] to-[#8A95FF]",
    socials: { linkedin: "#", x: "#", instagram: "#" },
    courses: ["wordpress", "seo-masterclass"],
    philosophy:
      "A site you can't maintain isn't done. Learn the post-launch craft and you'll never be out of work.",
    principles: [
      { title: "Operations first", desc: "Backups, hardening, uptime, the unsexy work that earns recurring revenue." },
      { title: "Document everything", desc: "If a client can run the site, they renew. We teach handoff as a feature." },
      { title: "Stack what compounds", desc: "Pair every build with an SEO retainer. One project becomes two revenue streams." },
    ],
    currentlyShipping:
      "Maintaining WordPress + SEO retainers for several local SMEs in Buea and Douala.",
    experienceYears: "5+ yrs",
  },
  {
    slug: "yann",
    name: "Yann Kamche",
    role: "WordPress · Webflow Masterclass · Graphic Design",
    image: "/yann.png",
    subtitle: "Software Developer | Designer",
    jobTitle: "CTO, Technical Lead",
    bio: "WordPress / WooCommerce specialist focused on performance and clean client hand-off.",
    longBio: [
      "Yann is a WordPress and Webflow specialist focused on performance, ecommerce and clean client hand-off.",
      "He co-teaches WordPress at Invollv Labs and will lead the upcoming Webflow Masterclass. His work centres on what happens after launch: speed budgets, conversion, maintenance and the documentation that lets a client run their own site without constant hand-holding.",
      "Students working with Yann learn the discipline of shipping sites that don't break in production.",
    ],
    tags: ["WordPress", "WooCommerce", "Webflow"],
    gradient: "from-[#1E2147] to-[#0015FF]",
    socials: { linkedin: "#", x: "#", instagram: "#" },
    courses: ["wordpress", "webflow-masterclass", "graphic-design"],
    philosophy:
      "A site that's fast, clean and easy to hand off is what separates a craftsman from a hobbyist.",
    principles: [
      { title: "Performance is a feature", desc: "We budget for speed from day one, not as a final polish step." },
      { title: "Clean hand-off", desc: "A site that breaks in production is a failed project. We ship docs and training." },
      { title: "Tools serve the work", desc: "WordPress, Webflow, custom, pick what fits the client, not your preference." },
    ],
    currentlyShipping:
      "Shipping Webflow rebuilds for ecommerce brands transitioning from legacy WordPress.",
    experienceYears: "4+ yrs",
  },
  {
    slug: "emma",
    name: "Ngwese Emmanuel",
    role: "Graphic Design · Brand Identity · UI/UX",
    image: "/emma.png",
    jobTitle: "Founder | CEO, Team Lead",
    bio: "Designer leading brand identity, graphic design, and contributing across UI/UX. Strong opinions on craft.",
    longBio: [
      "Emma is a designer with deep range, brand identity systems, graphic design and product UI all sit in her daily work for African fintech, lifestyle and media brands.",
      "At Invollv Labs, she leads Brand Identity & Strategy and Graphic Design, and contributes across UI/UX. Her teaching combines visual fundamentals (typography, colour, composition) with strategic thinking (positioning, audience, brand voice) so students don't graduate as decorators, they graduate as designers.",
      "She is unapologetically opinionated about craft and you will leave class with stronger taste than you came in with.",
    ],
    tags: ["Brand", "Graphic Design", "Typography"],
    gradient: "from-[#FFB45A] to-[#B5235D]",
    socials: { linkedin: "#", behance: "#", instagram: "#" },
    courses: ["graphic-design", "brand-identity-and-strategy", "ui-ux"],
    philosophy:
      "Taste is built, not given. You earn it by shipping work, getting critiqued and shipping again.",
    principles: [
      { title: "Critique is the curriculum", desc: "Every class ends with structured feedback. Tough but specific, always actionable." },
      { title: "Strategy before pixels", desc: "Why before what. We don't open Figma until we know what the brand is solving." },
      { title: "Type, colour, layout, drilled", desc: "The fundamentals get rehearsed every week. Range comes from a strong base." },
    ],
    currentlyShipping:
      "Leading identity systems for African fintech and lifestyle brands.",
    experienceYears: "6+ yrs",
  },
  {
    slug: "dre",
    name: "Leinyuy Partemus",
    role: "Graphic Design · UI/UX · Video Editing · 3D Motion · Brand Identity",
    image: "/dre.png",
    jobTitle: "Developer | UI/UX Designer",
    bio: "Visual generalist, graphic design, product UI, and video editing. Cuts and ships across all three.",
    longBio: [
      "Dre is a visual generalist with day-to-day work across graphic design, product UI and video editing, and a growing focus on 3D motion graphics.",
      "He co-teaches Graphic Design, UI/UX and Video Editing at Invollv Labs, and will lead the upcoming 3D Motion Graphics & Rendering course. Cohorts working with Dre get a single mentor across the visual stack, useful for the many students who don't yet know whether they want to design, motion or edit.",
      "His central message: pick a craft, but stay literate across the others.",
    ],
    tags: ["Graphic Design", "UI/UX", "Video", "Motion"],
    gradient: "from-[#FFB45A] to-[#FF7A45]",
    socials: { linkedin: "#", behance: "#", instagram: "#" },
    courses: ["graphic-design", "ui-ux", "video-editing"],
    philosophy:
      "Pick a craft, but stay literate across the others. The best visual people read the whole stack.",
    principles: [
      { title: "Cross-pollinate", desc: "What you learn editing video sharpens your UI. What you learn in UI sharpens your motion." },
      { title: "Ship reels, not exercises", desc: "Every project is portfolio-grade. We don't make work that goes into the bin." },
      { title: "Tools come second", desc: "Pacing, composition, hierarchy translate across CapCut, After Effects, Figma, get those right first." },
    ],
    currentlyShipping:
      "Cutting short-form for African creators and prototyping 3D motion pieces.",
    experienceYears: "5+ yrs",
  },
  {
    slug: "fresh",
    name: "Ekole Peter",
    role: "UI/UX · Framer Masterclass · Web Career Ignite",
    image: "/fresh.png",
    subtitle: "Data Scientist | Designer",
    jobTitle: "Creative Director",
    bio: "Lead UI/UX instructor. Designs product interfaces for SaaS startups and African fintech.",
    longBio: [
      "Fresh is a senior product designer who has shipped interfaces for SaaS startups and African fintech companies for the past several years.",
      "He leads the UI/UX programme at Invollv Labs and will headline the upcoming Framer Masterclass and Web Career Ignite track. His pedagogy is simple: every concept is taught by shipping it. Wireframes get built, prototypes get tested, design systems get used in real projects within the cohort.",
      "Students leave with portfolio pieces grounded in real product constraints, not in invented exercises.",
    ],
    tags: ["Figma", "UX Research", "Prototyping", "Framer"],
    gradient: "from-[#0015FF] to-[#4B5BFF]",
    socials: { linkedin: "#", dribbble: "#", x: "#" },
    courses: ["ui-ux", "framer-masterclass", "web-career-ignite"],
    philosophy:
      "Every concept is taught by shipping it. If we can't put it on a real screen, we don't cover it.",
    principles: [
      { title: "Real product, real constraints", desc: "We design against actual product briefs, not made-up coffee shop apps." },
      { title: "Systems over screens", desc: "A reusable design system is worth more than ten polished mocks." },
      { title: "Defend the decision", desc: "Every choice needs a reason. You leave class able to explain your work to a PM." },
    ],
    currentlyShipping:
      "Designing product UI for SaaS clients and African fintech startups.",
    experienceYears: "6+ yrs",
  },
  {
    slug: "kampete",
    name: "Peter Kampete",
    role: "Mobile Dev with AI · Video Editing · AI Fluency",
    image: "/kampete.png",
    subtitle: "Lead Software Engineer | Designer",
    jobTitle: "CTO, Technical Lead | Managing Director, Invollv Talks",
    bio: "Ships AI-first apps with Cursor and Claude as daily pair programmers. Also edits video and teaches AI fluency.",
    longBio: [
      "Kampete is a builder operating at the intersection of mobile development, AI tooling and video editing. He ships AI-first apps using Cursor and Claude as daily pair programmers.",
      "At Invollv Labs, Kampete leads Mobile Dev with AI and co-teaches Video Editing and AI Fluency. His students learn product thinking, app architecture and the strategic use of AI tooling, without getting trapped in either hype or boilerplate.",
      "He is the person to learn from if you want to ship real apps using AI as a daily tool, not a novelty.",
    ],
    tags: ["AI tools", "Mobile", "Architecture", "Video"],
    gradient: "from-[#4B5BFF] to-[#0A66FF]",
    socials: { linkedin: "#", github: "#", x: "#" },
    courses: ["mobile-dev-with-ai", "video-editing", "ai-fluency"],
    philosophy:
      "AI is a daily tool, not a novelty. Treat it like a junior pair programmer who never tires.",
    principles: [
      { title: "Architecture first", desc: "We design the system before we prompt for a single line of code." },
      { title: "Production-grade", desc: "Every app we build runs on real devices, with real users, and survives." },
      { title: "Bias to ship", desc: "Talking about apps is cheap. We aim to publish to the store by the end of the cohort." },
    ],
    currentlyShipping:
      "Shipping AI-first mobile apps and editing for African creators.",
    experienceYears: "5+ yrs",
  },
  {
    slug: "cyril",
    name: "Nkwi Cyril",
    role: "AI Fluency",
    image: "/cyril.png",
    jobTitle: "Full-Stack Developer",
    bio: "AI strategist. Uses LLMs daily across design, code, research and writing. Teaches what actually works.",
    longBio: [
      "Cyril is an AI strategist and builder who uses LLMs every day across design, code, research and writing, the same workflows he teaches at Invollv Labs.",
      "He leads the AI Fluency programme: an 8-week, beginner-friendly arc that takes students from 'never written code' to confidently using AI tools to build websites, apps and automations.",
      "His teaching cuts through hype: students learn prompt frameworks, no-code tools, simple APIs and the judgement of when to use AI versus when to do it yourself.",
    ],
    tags: ["LLMs", "Prompting", "Automations"],
    gradient: "from-[#0015FF] to-[#1E2147]",
    socials: { linkedin: "#", x: "#", website: "#" },
    courses: ["ai-fluency"],
    philosophy:
      "Hype dies. Workflows compound. Learn the second one and you'll outlast every trend cycle.",
    principles: [
      { title: "Frameworks over magic", desc: "Repeatable prompt patterns beat one-off brilliance. We teach the system." },
      { title: "Judge the output", desc: "AI is confident, not correct. Spotting bad answers is half the skill." },
      { title: "Stack tools intentionally", desc: "No-code, code, automation, each has its place. We learn when to use which." },
    ],
    currentlyShipping:
      "Building AI-powered workflows and writing for an audience of practitioners.",
    experienceYears: "4+ yrs",
  },
  {
    slug: "charles",
    name: "Charles Tima",
    role: "AI Fluency · Data Analysis with Python",
    image: "/Charles tima.png",
    jobTitle: "DevOps Engineer",
    bio: "Builder and AI educator focused on practical workflows over hype. Also leads Data Analysis with Python.",
    longBio: [
      "Charles is a builder and educator with a focus on practical AI workflows, and a working data analyst in his own right.",
      "He co-teaches AI Fluency at Invollv Labs and will lead the upcoming Data Analysis with Python course. His cohorts learn the messy, real version of these crafts: cleaning bad data, fixing broken automations, debugging models with the same calm pragmatism you'd want from a senior teammate.",
      "If you want to learn AI and data with no hype and lots of hands-on work, his classes are where to start.",
    ],
    tags: ["AI tools", "Python", "Data"],
    gradient: "from-[#1E2147] to-[#4B5BFF]",
    socials: { linkedin: "#", github: "#", x: "#" },
    courses: ["ai-fluency", "data-analysis-python"],
    philosophy:
      "Most real work is debugging dirty data and broken pipelines. We rehearse that, calmly.",
    principles: [
      { title: "Reality over toy data", desc: "We work with messy, real-world datasets, not the polished kind from textbooks." },
      { title: "Decision-grade output", desc: "Every analysis ends with a chart and a recommendation. No dangling notebooks." },
      { title: "Boring is reliable", desc: "Conservative stack, clean code, repeatable methods. Excitement is a code smell." },
    ],
    currentlyShipping:
      "Running practical AI workflows and operating data analyses for African operators.",
    experienceYears: "4+ yrs",
  },
];

export function getMentor(slug: string) {
  return MENTORS.find((m) => m.slug === slug);
}
