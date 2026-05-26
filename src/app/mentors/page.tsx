import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Calendar, Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Mentors — Invollv Labs",
  description: "Taught by practitioners, not professors. Meet the working pros leading every Invollv Labs cohort.",
};

const MENTORS = [
  {
    name: "Henry",
    role: "WordPress · SEO Fundamentals",
    bio: "Senior WordPress developer and SEO practitioner. Ships sites + ranks them for African brands.",
    tags: ["WordPress", "SEO", "Content"],
    gradient: "from-[#0F6E56] to-[#7BD2B2]",
  },
  {
    name: "Perry",
    role: "WordPress · SEO Fundamentals",
    bio: "Builds and maintains WordPress sites for SMEs and runs SEO retainers in parallel.",
    tags: ["WordPress", "SEO", "Maintenance"],
    gradient: "from-[#0015FF] to-[#8A95FF]",
  },
  {
    name: "Yann",
    role: "WordPress",
    bio: "WordPress / WooCommerce specialist focused on performance and clean client hand-off.",
    tags: ["WordPress", "WooCommerce"],
    gradient: "from-[#1E2147] to-[#0015FF]",
  },
  {
    name: "Emma",
    role: "Graphic Design · Brand Identity · UI/UX",
    bio: "Designer leading brand identity, graphic design, and contributing across UI/UX. Strong opinions on craft.",
    tags: ["Brand", "Graphic Design", "Typography"],
    gradient: "from-[#FFB45A] to-[#B5235D]",
  },
  {
    name: "Dre",
    role: "Graphic Design · UI/UX · Video Editing",
    bio: "Visual generalist — graphic design, product UI, and video editing. Cuts and ships across all three.",
    tags: ["Graphic Design", "UI/UX", "Video"],
    gradient: "from-[#FFB45A] to-[#FF7A45]",
  },
  {
    name: "Fresh",
    role: "UI/UX",
    bio: "Lead UI/UX instructor. Designs product interfaces for SaaS startups and African fintech.",
    tags: ["Figma", "UX Research", "Prototyping"],
    gradient: "from-[#0015FF] to-[#4B5BFF]",
  },
  {
    name: "Kampete",
    role: "Mobile Dev with AI · Video Editing · AI Fluency",
    bio: "Ships Flutter apps with AI as a daily pair programmer. Also edits video and teaches AI fluency.",
    tags: ["Flutter", "AI tools", "Video"],
    gradient: "from-[#4B5BFF] to-[#0A66FF]",
  },
  {
    name: "Cyril",
    role: "AI Fluency",
    bio: "AI strategist. Uses LLMs daily across design, code, research and writing. Teaches what actually works.",
    tags: ["LLMs", "Prompting", "Automations"],
    gradient: "from-[#0015FF] to-[#1E2147]",
  },
  {
    name: "Charles",
    role: "AI Fluency",
    bio: "Builder and AI educator. Focused on practical workflows over hype.",
    tags: ["AI tools", "Workflows", "Productivity"],
    gradient: "from-[#1E2147] to-[#4B5BFF]",
  },
];

export default function MentorsPage() {
  return (
    <>
      <Hero />
      <Grid />
      <Availability />
      <Become />
    </>
  );
}

function Hero() {
  return (
    <PageHero
      label="Mentors"
      title={
        <>
          Taught by practitioners,
          <br />
          <span className="text-white/45">not</span>{" "}
          <span className="italic text-brand">professors.</span>
        </>
      }
      description="Every Invollv Labs mentor is actively working in their field — bringing live client work, current tools and real industry experience into every class."
    />
  );
}

function Grid() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MENTORS.map((m) => (
            <article
              key={m.name}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-white/15 hover:shadow-lg"
            >
              <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${m.gradient}`}>
                <div className="absolute inset-0 bg-grid opacity-[0.08]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl text-foreground">{m.name}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/80">{m.bio}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {m.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                  <span className="text-xs text-muted-foreground">View profile</span>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand transition-transform group-hover:translate-x-0.5"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Availability() {
  const items = [
    { icon: Calendar, title: "Scheduled office hours", body: "Fixed weekly time slots during your course. Bring real work, get real feedback." },
    { icon: MessageCircle, title: "On-demand support", body: "WhatsApp / Discord support throughout your course. Replies in hours, not days." },
    { icon: Heart, title: "Lifetime guidance", body: "After graduation, your mentor stays accessible for career and business questions. Forever." },
  ];
  return (
    <Section>
      <div className="container-wide">
        <SectionHeading
          eyebrow="Availability"
          title="Access to mentors — during and after."
          description="A mentor relationship doesn't end at graduation. Here's what 'lifetime mentorship' actually means at Invollv Labs."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-7">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Become() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 md:p-12">
          <SectionEyebrow>Become a mentor</SectionEyebrow>
          <h2 className="mt-5 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
            Want to teach the next generation of African builders?
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            We're always looking for working digital professionals who care about
            education. Share your knowledge, earn additional income, and give back
            to the African ecosystem.
          </p>
          <div className="mt-7">
            <Button asChild size="lg" className="h-12 bg-brand px-6 text-base text-brand-foreground hover:bg-brand/90">
              <Link href="/contact?topic=mentor">
                Express interest <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
