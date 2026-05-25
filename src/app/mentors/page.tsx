import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Calendar, Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";

export const metadata: Metadata = {
  title: "Mentors — Invollv Labs",
  description: "Taught by practitioners, not professors. Meet the working pros leading every Invollv Labs cohort.",
};

const MENTORS = [
  {
    name: "Lead UX Mentor",
    role: "Senior Product Designer",
    bio: "Designs SaaS interfaces for African fintech and global startups. Brings live client work into every session.",
    tags: ["Figma", "UX Design", "Design systems"],
    bilingual: true,
    gradient: "from-[#0015FF] to-[#8A95FF]",
  },
  {
    name: "Webflow Mentor",
    role: "No-code Web Professional",
    bio: "Builds high-converting Webflow sites for ambitious brands across CM, NG and the US. Webflow Expert certified.",
    tags: ["Webflow", "Brand", "Framer"],
    bilingual: true,
    gradient: "from-[#0F6E56] to-[#7BD2B2]",
  },
  {
    name: "SEO Mentor",
    role: "SEO Consultant · 7+ years",
    bio: "Helped African SaaS and ecommerce brands rank for high-intent terms in competitive global markets.",
    tags: ["SEO", "WordPress", "Content"],
    bilingual: false,
    gradient: "from-[#FFB45A] to-[#B5235D]",
  },
  {
    name: "Brand Mentor",
    role: "Brand Strategist & CD",
    bio: "Builds identity systems for African fintech, lifestyle and media brands. Strong opinions on craft.",
    tags: ["Brand", "Strategy", "Identity"],
    bilingual: true,
    gradient: "from-[#1E2147] to-[#0015FF]",
  },
  {
    name: "WordPress Mentor",
    role: "Senior WordPress & WooCommerce Dev",
    bio: "Has shipped over 80 WordPress sites for African and international clients. Loves teaching the fundamentals.",
    tags: ["WordPress", "WooCommerce", "Retainers"],
    bilingual: false,
    gradient: "from-[#0A0A0F] to-[#1E9E7A]",
  },
  {
    name: "App Mentor",
    role: "Mobile dev & no-code specialist",
    bio: "Builds Flutterflow apps for African founders. Believes mobile-first is the only way for African builders.",
    tags: ["Flutterflow", "Firebase", "Mobile"],
    bilingual: true,
    gradient: "from-[#4B5BFF] to-[#0A66FF]",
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
    <Section className="relative overflow-hidden" bleed>
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />
      <div className="container-wide pt-20 pb-12 md:pt-28 md:pb-16 text-center">
        <SectionEyebrow className="mx-auto">Mentors</SectionEyebrow>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
          Taught by practitioners, <br />
          not <span className="gradient-text italic">professors.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Every Invollv Labs mentor is actively working in their field — bringing
          live client work, current tools and real industry experience into every
          class.
        </p>
      </div>
    </Section>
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
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-foreground/15 hover:shadow-lg"
            >
              <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${m.gradient}`}>
                <div className="absolute inset-0 bg-grid opacity-[0.08]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
                <div className="absolute right-4 top-4 flex flex-wrap gap-1.5">
                  {m.bilingual && (
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#02030E]">
                      Bilingual
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl text-foreground">{m.name}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-foreground/80">{m.bio}</p>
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
