export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string; attrib?: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  read: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: BlogBlock[];
};

/**
 * Imagery: Unsplash hotlinks with stable photo IDs, chosen per article topic.
 * `images.unoptimized: true` is on, so they render via plain <img>.
 */
export const POSTS: BlogPost[] = [
  {
    slug: "charge-western-rates-from-buea",
    title:
      "How to charge Western rates from Buea (without losing local clients)",
    excerpt:
      "A practical playbook for African freelancers. How to position, package and price your work for both global and local markets, without burning the bridge between them.",
    category: "Career & freelancing",
    author: "Lead UX Mentor",
    date: "12 Jan 2026",
    read: "8 min read",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=80",
    imageAlt:
      "Notebook, calculator and laptop on a wooden desk, a pricing strategy session.",
    body: [
      {
        type: "p",
        text: "Every African freelancer eventually hits the same fork in the road. You start charging local rates because that is what the people around you can pay. Then you discover Twitter, Behance, and Upwork, and find designers in Berlin or San Francisco quoting ten times your number for the same kind of work. The instinct is to flip overnight, scrap your local clients, and chase global ones. Almost nobody pulls this off. Most stall halfway, lose their old base, and never break into the new one.",
      },
      {
        type: "p",
        text: "There is a better way. Build a deliberate two-track pricing system that lets you serve local clients at sustainable rates while charging international clients what your work is actually worth. Done right, it doubles your income without burning the bridge that got you here.",
      },
      { type: "h2", text: "Stop pricing the hour. Price the outcome." },
      {
        type: "p",
        text: "The single biggest mistake new freelancers make is selling time. An hourly rate caps your income at the number of hours in a day and trains clients to negotiate you down to junior wages. The fix is to package your work as outcomes, not hours. A landing page that converts is worth what it makes the client, not how long you took to build it.",
      },
      {
        type: "p",
        text: "Start by writing down three to five common deliverables you sell. A brand identity. A five-page website. A monthly content retainer. Then set a fixed price for each, with a clear scope. The conversation with the client moves from 'how much per hour' to 'what does this brand kit include' and you have already won half the battle.",
      },
      { type: "h2", text: "Run two price sheets, not two personas." },
      {
        type: "p",
        text: "You do not need to invent a fake studio or a Western alter ego. You need two price sheets, both honest, and a clear rule for which one a client gets. The local sheet is built for SME budgets in XAF and accepts mobile money. The international sheet is built in USD or EUR and is wired to Wise or Payoneer.",
      },
      {
        type: "p",
        text: "The trick is in the rule that decides which sheet applies. We recommend a simple test: which currency does the client invoice in. If they pay you in XAF, they get the local sheet. If they pay you in USD, EUR, or GBP, they get the international one. This is not exploitation, it is reality. Their cost of doing business and their willingness to pay are different by an order of magnitude.",
      },
      { type: "h2", text: "Package the same work three ways" },
      {
        type: "p",
        text: "For each deliverable, build three tiers. A starter, a standard, and a premium. The starter is for local SMEs and serious students. The standard is your sweet spot. The premium is what international clients pay when they want the works.",
      },
      {
        type: "ol",
        items: [
          "Starter: scoped tight, time-boxed, payment up front. Optimised for cash flow, not margin.",
          "Standard: scoped for one revision round, structured deliverables, 50/50 payment.",
          "Premium: scoped broadly, multiple revisions, strategy session, 30/40/30 payment.",
        ],
      },
      { type: "h2", text: "Get paid without losing 8% to FX" },
      {
        type: "p",
        text: "If you take international payments through PayPal or your bank, you can lose 5 to 12 percent to fees and bad exchange rates before the money even hits your account. Use Wise for invoicing in USD and EUR, Payoneer if a client insists on it, and crypto when you have a buyer who can move quickly. For local payments, mobile money is non-negotiable. Make it frictionless or you lose deals.",
      },
      { type: "h2", text: "Mention the local rate first, never the global one" },
      {
        type: "p",
        text: "When you are starting out, post your work and your local rate publicly. Local clients see a designer they can actually afford. International clients see a portfolio they want and assume your rate is hidden because it is custom. They are right. When they reach out, you quote them the international sheet. Nobody is misled, everyone is served.",
      },
      { type: "h2", text: "The mindset shift" },
      {
        type: "p",
        text: "The hardest part is psychological. You are used to feeling grateful when a client says yes. International clients will say yes to numbers that feel impossible to you, and they will not blink. That is not greed, that is the market. Your job is to deliver the work, on time, at the standard they expect. The rate is theirs to question, not yours to apologise for.",
      },
      {
        type: "quote",
        text: "The first time I quoted an American client in USD, I almost added a discount before I sent it. He paid the same day, and asked when we could start. That number was already a discount by his standards.",
        attrib: "Cohort 01 student",
      },
      {
        type: "p",
        text: "Build the two sheets this week. Use them on the next two new client conversations. Watch what happens.",
      },
    ],
  },
  {
    slug: "auto-layout-that-scales",
    title: "Auto layout that scales: a Figma deep dive",
    excerpt:
      "Auto layout is the single feature that separates a Figma file you can ship from one that breaks the moment someone touches it.",
    category: "Skill guide",
    author: "Fresh",
    date: "08 Jan 2026",
    read: "7 min read",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Hand sketched UI wireframes and layout grids on a designer's sketchbook.",
    body: [
      {
        type: "p",
        text: "Most Figma files break the moment a real engineer or another designer opens them. Spacing is inconsistent. A button that looks fine in the mock falls apart when the label gets longer. A card that scales on one screen explodes on the next. The fix is the same in every case: auto layout, used the way Figma intended.",
      },
      { type: "h2", text: "Treat every group like a component" },
      {
        type: "p",
        text: "The first rule is that you almost never want a plain group. The moment two or more elements sit next to each other in any meaningful way, wrap them in an auto layout frame. Headers and labels. Icon and text. Tags in a row. Auto layout is not a special tool for advanced users, it is the default container for serious work.",
      },
      { type: "h2", text: "Decide the resize behaviour on day one" },
      {
        type: "p",
        text: "Every auto layout frame has three behaviours on each axis: hug contents, fixed, or fill container. Getting these right at the start saves you hours of cleanup later. The general pattern is:",
      },
      {
        type: "ul",
        items: [
          "Buttons hug horizontally, fixed height. The label decides the width.",
          "Cards fill horizontally, hug vertically. Width comes from the parent, height from the content.",
          "Full page sections fill on both axes. They follow the viewport.",
        ],
      },
      { type: "h2", text: "Spacing is a system, not a decision" },
      {
        type: "p",
        text: "Pick a spacing scale and stop making decisions about gaps. Four, eight, twelve, sixteen, twenty four, thirty two, forty eight. Every gap in your file should be one of those numbers. Save them as variables so an entire system can be reskinned in seconds.",
      },
      {
        type: "p",
        text: "Padding is the same. A card has the same internal padding everywhere. A button has the same internal padding everywhere. When everything follows the same scale, your designs look professional even before anyone notices why.",
      },
      { type: "h2", text: "Variants do half the engineering for you" },
      {
        type: "p",
        text: "Combine auto layout with component variants and you can hand off a design system that an engineer can build with minimal interpretation. A button component with primary, secondary, and ghost variants, each with size and state properties, is a contract. The engineer reads it and ships it.",
      },
      { type: "h2", text: "The 30 minute audit" },
      {
        type: "p",
        text: "Open your most recent file. Find a card or section that took you ages to align. Wrap it in auto layout. Set the directions. Apply the spacing scale. Convert it to a component. Now duplicate it and try to break it by editing the text inside. If it stays clean, you have arrived. If it breaks, you have learned something specific to fix. Repeat across one or two more components per week and your craft compounds.",
      },
    ],
  },
  {
    slug: "5-seo-mistakes-african-saas-founders",
    title: "5 SEO mistakes African SaaS founders keep making",
    excerpt:
      "After auditing dozens of African SaaS sites, the same five mistakes show up over and over. They all cost ranking. Fortunately, all five are fixable in a weekend.",
    category: "African tech",
    author: "Henry",
    date: "03 Jan 2026",
    read: "5 min read",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Laptop screen showing analytics charts and search performance graphs.",
    body: [
      {
        type: "p",
        text: "African SaaS founders ship hard. The product gets built, the landing page goes live, the team starts hunting users. Almost always, the SEO conversation gets postponed until growth stalls, and by then it is months of unnecessary catch up. After auditing dozens of African SaaS sites, the same five mistakes show up over and over. Fix these and you start ranking for the terms you actually want, instead of bidding for them every month.",
      },
      { type: "h2", text: "1. Targeting brand terms only" },
      {
        type: "p",
        text: "Half the sites we audit only rank for their own brand name. That is fine if everyone already knows you exist. If you are early stage, you need to rank for the problem you solve. Write the search term a user would type before they know your product exists, and build a page that answers it specifically.",
      },
      { type: "h2", text: "2. One generic features page" },
      {
        type: "p",
        text: "A single features page that lists everything you do is a missed opportunity. Each major feature deserves its own URL with its own focused content. One page per feature, with one search intent per page. Google rewards specificity.",
      },
      { type: "h2", text: "3. Ignoring Search Console" },
      {
        type: "p",
        text: "Search Console is free and gives you exactly the data you need. The most underused report is the query report, which shows you which searches already drive impressions to your site. Most early stage sites have several queries pulling in impressions but not clicks. Each one is a page waiting to be written.",
      },
      { type: "h2", text: "4. No internal linking strategy" },
      {
        type: "p",
        text: "Every page on your site is a vote. If your blog post about pricing strategies does not link to your pricing page, you are not telling Google those two pages are related. Pick five to ten core pages, the ones you really want to rank, and make sure they are linked from every relevant post.",
      },
      { type: "h2", text: "5. Treating SEO as a launch task" },
      {
        type: "p",
        text: "SEO is not a thing you do once at launch and forget. It is a discipline. One page per week, written with intent, internally linked, indexed via Search Console. Twelve months of that compounds into a moat your competitors cannot buy out.",
      },
      {
        type: "p",
        text: "Pick the easiest one of the five for your team this week. Fix it. Then come back to this list next week and do the next one.",
      },
    ],
  },
  {
    slug: "from-cohort-to-client-60-days",
    title:
      "From cohort to client: how 3 students landed paid work in 60 days",
    excerpt:
      "Three Cohort 01 students went from no portfolio to first paid project inside 60 days. Here is exactly what they did, told in their own words.",
    category: "Student story",
    author: "Invollv Labs Editorial",
    date: "28 Dec 2025",
    read: "6 min read",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Three students collaborating around a laptop in a co working space.",
    body: [
      {
        type: "p",
        text: "Cohort 01 started in October 2025. Sixty days in, three students had already been paid for design work. They were not exceptional cases. They were paying attention to the same advice every cohort gets, and they acted on it earlier than most.",
      },
      { type: "h2", text: "Marvel, 22, UI/UX cohort" },
      {
        type: "p",
        text: "Marvel sent every weekly assignment to her LinkedIn the day she finished it. By week five, a Douala SME founder reached out asking if she did landing pages. She said yes, quoted a starter package she had drafted in class, and shipped a five page Webflow site three weeks later. Forty thousand XAF for the first paid build. She has done two more since.",
      },
      {
        type: "quote",
        text: "I was scared to charge anything at first. My mentor made me build a starter package with a fixed price in our first month. That price was the only reason I had something to send when the founder asked.",
        attrib: "Marvel",
      },
      { type: "h2", text: "Ange, 24, Brand identity cohort" },
      {
        type: "p",
        text: "Ange used the first month to build a self initiated case study for a fictional African coffee brand. She posted the process on Instagram, daily, with progress shots. By week seven, a real coffee brand in Yaoundé reached out. Ange ran the same process for the real client and closed for one hundred and twenty thousand XAF on a three week timeline.",
      },
      { type: "h2", text: "Bryan, 26, WordPress cohort" },
      {
        type: "p",
        text: "Bryan ran the WordPress maintenance pitch every Friday after class. Five SMEs, one cold email, every Friday. By week six, two had said yes to a monthly retainer at thirty thousand XAF each. He was earning sixty thousand XAF a month in recurring revenue before the cohort had even finished.",
      },
      {
        type: "quote",
        text: "Friday emails were boring. I sent the same template five times a week. I thought I was being annoying. Two said yes. I learned that 'annoying' is mostly a story I was telling myself.",
        attrib: "Bryan",
      },
      { type: "h2", text: "The pattern" },
      {
        type: "p",
        text: "All three did the same three things. They priced a starter package early. They put their work in public, consistently. They reached out to real prospects before they felt ready. None of this is exotic. All of it is hard if you wait to feel confident first.",
      },
      {
        type: "p",
        text: "If you are in a cohort right now, pick one of those three actions and run it this week. Sixty days is shorter than you think.",
      },
    ],
  },
  {
    slug: "webflow-vs-framer-2026",
    title: "Webflow vs Framer in 2026: which one should you learn first?",
    excerpt:
      "Both ship beautiful websites without code. They serve different markets and different kinds of designers. Here is how to pick the right one for the kind of work you actually want.",
    category: "Tools",
    author: "Yann",
    date: "22 Dec 2025",
    read: "5 min read",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Browser style visual design tool with components and a moodboard.",
    body: [
      {
        type: "p",
        text: "Webflow and Framer are the two visual web platforms designers should pay attention to right now. Both let you ship complete sites without writing code. They are not interchangeable. They serve different markets, different aesthetics, and different kinds of work. Picking the wrong one wastes weeks. Picking the right one opens doors.",
      },
      { type: "h2", text: "Webflow is for production websites" },
      {
        type: "p",
        text: "Webflow gives you a real CMS, real ecommerce, real SEO controls, and a mature ecosystem of plugins and developers. If your client needs a marketing site with a blog, a careers page, and a way to collect leads into HubSpot, Webflow is the answer. The learning curve is steeper. The ceiling is higher.",
      },
      { type: "h2", text: "Framer is for high craft marketing sites" },
      {
        type: "p",
        text: "Framer started as a prototyping tool and grew into a real publishing platform. Its strength is interactions and animation. If your client needs a stunning launch site for a product or a portfolio that feels alive, Framer is faster to build and almost always looks better out of the box. Its CMS is competent, its SEO has matured, and its hosting is excellent. The ceiling is lower than Webflow on the data side, higher on the visual side.",
      },
      { type: "h2", text: "Pick by the client, not the tool" },
      {
        type: "ul",
        items: [
          "B2B SaaS marketing site with CMS, careers, and integrations: Webflow.",
          "Personal portfolio, agency site, or product launch: Framer.",
          "Ecommerce store with custom shipping logic: Webflow.",
          "High end landing page for a campaign or product hunt drop: Framer.",
          "Client who insists on full editor access for a non technical team: Webflow.",
        ],
      },
      { type: "h2", text: "The honest answer" },
      {
        type: "p",
        text: "If you are starting from zero in 2026 and want to build a business, learn Webflow first. It services more types of clients, more retainers, and more recurring revenue. Once you are comfortable, learn Framer. Together they cover almost every modern client brief, and switching between them gets faster every project.",
      },
    ],
  },
  {
    slug: "pricing-your-first-design-retainer",
    title: "Pricing your first design retainer: a 5 step framework",
    excerpt:
      "Retainers turn project work into recurring revenue. They are how working designers stop chasing the next deal every month. Here is how to price your first one.",
    category: "Career",
    author: "Emma",
    date: "15 Dec 2025",
    read: "8 min read",
    image:
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Designer working at a clean desk with a contract document and laptop.",
    body: [
      {
        type: "p",
        text: "A retainer is the moment a designer stops being a freelancer and becomes a small business. The lights stay on every month, you stop hunting for the next gig, and your time on the project compounds because you know the client, the brand, and the stack. Most designers want a retainer. Almost none price the first one correctly.",
      },
      {
        type: "p",
        text: "Here is a five step framework that has worked across dozens of first retainer deals in the African market.",
      },
      { type: "h2", text: "Step 1. Define what the client gets" },
      {
        type: "p",
        text: "A retainer is not 'I am available'. A retainer is a list. Three social posts per week. One landing page per month. Email response in 24 hours. Two strategy calls per month. The clearer the list, the easier the price.",
      },
      { type: "h2", text: "Step 2. Translate the list into hours" },
      {
        type: "p",
        text: "For each item on the list, write down how many hours it actually takes you. Be honest. Three social posts is four hours of work, not one. Then add fifteen percent for client communication and feedback rounds. This is not the rate, it is the load.",
      },
      { type: "h2", text: "Step 3. Pick your hourly cost, not your hourly rate" },
      {
        type: "p",
        text: "The mistake is to multiply hours by your project rate. Retainers are priced lower per hour because they are predictable revenue. A good starting point is sixty to seventy five percent of your project hourly. The client gets a discount, you get reliability.",
      },
      { type: "h2", text: "Step 4. Round up to a clean number" },
      {
        type: "p",
        text: "If the math says 38,500 XAF, charge 40,000. If it says 380 USD, charge 400. Clean numbers are easier to sell and easier to remember. They also give you a small margin for the inevitable extra work.",
      },
      { type: "h2", text: "Step 5. Build a three month minimum into the contract" },
      {
        type: "p",
        text: "Retainers are an investment for both sides. Three months gives you time to build context and the client time to see results. After three months, switch to monthly rolling. Most clients renew for six to twelve months once the first quarter is in.",
      },
      { type: "h2", text: "Common mistakes to avoid" },
      {
        type: "ul",
        items: [
          "Pricing per hour instead of per deliverable. Clients hate watching a meter.",
          "Saying yes to scope creep without renegotiating. The retainer is a contract, not a friendship.",
          "Forgetting to include a kill fee. If the client cancels mid month, half the month should still be paid.",
          "Treating the retainer as guaranteed forever. Earn it every month by communicating what you did and what is next.",
        ],
      },
      {
        type: "p",
        text: "Run this exercise on paper for one current client. Build the list. Price it. Pitch it next week. The first retainer is the hardest. After that, you have a template.",
      },
    ],
  },
  {
    slug: "design-systems-for-tiny-teams",
    title: "Design systems for tiny teams (the African startup way)",
    excerpt:
      "You do not need a design systems team to have a design system. You need taste, three tokens, and the discipline to actually use them.",
    category: "Skill guide",
    author: "Dre",
    date: "08 Dec 2025",
    read: "9 min read",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "A modular design system grid with reusable UI components.",
    body: [
      {
        type: "p",
        text: "Most design systems content online is written for the team building Material Design at Google. Six designers, three engineers, a release schedule. Most African startups do not have that. They have one designer, two engineers, and a deadline. The good news is that the design system you actually need at this size is much smaller than the internet would have you believe.",
      },
      { type: "h2", text: "Three tokens beat fifty components" },
      {
        type: "p",
        text: "At the smallest scale, a design system is three things: colour, type, and spacing. Get those right and the components write themselves. Pick six colours. Pick two font sizes for body and three for headings. Pick a spacing scale of four, eight, twelve, sixteen, twenty four. That is the system. Everything else is built on top.",
      },
      { type: "h2", text: "Save them as Figma variables on day one" },
      {
        type: "p",
        text: "The moment you have your six colours, save them as variables, not as styles. Variables can be referenced in code, switched between themes, and updated globally. Same with your spacing scale and your font sizes. The cost of doing this on day one is ten minutes. The cost of doing it after the fact is days of cleanup.",
      },
      { type: "h2", text: "Component library, not pattern library" },
      {
        type: "p",
        text: "Build five components in the first week. Button, input, card, badge, modal. That is enough for ninety percent of a marketing site or an internal tool. Resist the urge to design a 'system' of twenty components before the first one ships. Designing in the abstract is fun. Designing against real screens is what makes a system useful.",
      },
      { type: "h2", text: "Documentation, the cheap version" },
      {
        type: "p",
        text: "Documentation does not mean a Notion site with twenty pages. It means one paragraph per component, in the Figma file, explaining when to use it and when not to. If a new designer joins the team and reads the file, they should be able to ship a screen without bothering anyone. That is the bar.",
      },
      { type: "h2", text: "The audit" },
      {
        type: "p",
        text: "Open your current product file. Count the unique colours used. If it is more than ten, you have drift. Count the unique font sizes. If it is more than seven, you have drift. Count the gap values. If you see threes, fives, sevens, you have drift. Spend a weekend pulling everything back into the system. Productivity for the rest of the year will compound from that fix.",
      },
      {
        type: "quote",
        text: "I used to design every new feature with new colours and new spacing because I was bored. Then I had to ship four features in a month. The system saved me. Boredom is not a design constraint.",
        attrib: "Cohort 01 student",
      },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

export const FEATURED_POST = POSTS.find((p) => p.featured) ?? POSTS[0];
export const OTHER_POSTS = POSTS.filter((p) => !p.featured);
