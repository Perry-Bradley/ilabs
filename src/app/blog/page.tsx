import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";

export const metadata: Metadata = {
  title: "Blog — Invollv Labs",
  description: "Free knowledge for Cameroon's next generation of digital builders.",
};

const FEATURED = {
  title: "How to charge Western rates from Buea (without losing local clients)",
  excerpt:
    "A practical playbook for African freelancers — how to position, package and price your work for both global and local markets.",
  category: "Career & freelancing",
  author: "Lead UX Mentor",
  date: "12 Jan 2026",
  read: "8 min read",
  gradient: "from-[#0015FF] to-[#8A95FF]",
};

const ARTICLES = [
  { title: "Auto-layout that scales: a Figma deep dive", category: "Skill guide", read: "7 min", gradient: "from-[#0A0A0F] to-[#0015FF]" },
  { title: "5 SEO mistakes African SaaS founders keep making", category: "African tech", read: "5 min", gradient: "from-[#FFB45A] to-[#B5235D]" },
  { title: "From cohort to client: how 3 students landed paid work in 60 days", category: "Student story", read: "6 min", gradient: "from-[#0F6E56] to-[#7BD2B2]" },
  { title: "Webflow vs Framer in 2026: which one should you learn first?", category: "Tools", read: "5 min", gradient: "from-[#4B5BFF] to-[#C9CEFF]" },
  { title: "Pricing your first design retainer: a 5-step framework", category: "Career", read: "8 min", gradient: "from-[#B5235D] to-[#FFB45A]" },
  { title: "Design systems for tiny teams (the African startup way)", category: "Skill guide", read: "9 min", gradient: "from-[#1E2147] to-[#4B5BFF]" },
];

const CATEGORIES = ["All", "Skill guides", "Career & freelancing", "African tech", "Tools & resources", "Student stories"];

export default function BlogPage() {
  return (
    <>
      <Hero />
      <Filters />
      <Featured />
      <Grid />
      <Newsletter />
    </>
  );
}

function Hero() {
  return (
    <Section className="relative overflow-hidden" bleed>
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />
      <div className="container-wide pt-20 pb-12 md:pt-28 md:pb-16 text-center">
        <SectionEyebrow className="mx-auto">Writing</SectionEyebrow>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
          Free knowledge. <span className="gradient-text italic">No paywall.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Practical guides, industry insights and career advice for Cameroon's
          next generation of digital builders.
        </p>
      </div>
    </Section>
  );
}

function Filters() {
  return (
    <div className="border-t border-white/[0.06]">
      <div className="container-wide flex flex-wrap items-center gap-2 py-4">
        {CATEGORIES.map((c, i) => (
          <button
            key={c}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              i === 0
                ? "bg-brand text-white"
                : "text-foreground/70 hover:bg-card hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

function Featured() {
  return (
    <Section className="border-t border-border">
      <div className="container-wide">
        <article className="group overflow-hidden rounded-3xl border border-border bg-card transition-all hover:border-foreground/15">
          <div className="grid gap-0 md:grid-cols-12">
            <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br md:col-span-6 md:aspect-auto ${FEATURED.gradient}`}>
              <div className="absolute inset-0 bg-grid opacity-[0.08]" />
              <div className="absolute left-6 top-6">
                <Badge className="bg-white text-[#02030E]">{FEATURED.category}</Badge>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 md:col-span-6 md:p-12">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Featured · {FEATURED.date} · {FEATURED.read}
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
                {FEATURED.title}
              </h2>
              <p className="mt-4 text-base text-muted-foreground">{FEATURED.excerpt}</p>
              <div className="mt-7 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand to-[#8A95FF]" />
                  <span className="text-sm text-foreground">{FEATURED.author}</span>
                </div>
                <Button size="sm" className="bg-brand text-brand-foreground hover:bg-brand/90">
                  Read article <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}

function Grid() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <SectionHeading eyebrow="Latest" title="Recent writing." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((a) => (
            <article key={a.title} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-foreground/15">
              <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${a.gradient}`}>
                <div className="absolute inset-0 bg-grid opacity-[0.08]" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <Badge variant="secondary" className="w-fit bg-brand-soft text-brand">{a.category}</Badge>
                <h3 className="mt-4 font-display text-lg leading-snug text-foreground">{a.title}</h3>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <span className="text-xs text-muted-foreground">{a.read}</span>
                  <ArrowRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button variant="outline" size="lg">Load more articles</Button>
        </div>
      </div>
    </Section>
  );
}

function Newsletter() {
  return (
    <Section className="border-t border-white/[0.06] bg-brand/[0.04]">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow className="mx-auto">Newsletter</SectionEyebrow>
          <h2 className="mt-6 font-display text-3xl tracking-tight text-foreground sm:text-4xl">
            Weekly digital skills insights, in your inbox.
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Free guides, tool updates and career tips for digital builders in
            Cameroon. No fluff.
          </p>
          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <Input type="email" placeholder="you@example.com" className="h-12" />
            <Button size="lg" className="h-12 bg-brand text-brand-foreground hover:bg-brand/90">
              Subscribe <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </Section>
  );
}
