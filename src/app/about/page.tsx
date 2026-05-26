import type { Metadata } from "next";
import { Compass, Eye, Heart } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";

export const metadata: Metadata = {
  title: "About — Invollv Labs",
  description:
    "65% of Cameroon's population is under 25. We're preparing them for the future of work.",
};

export default function AboutPage() {
  return (
    <>
      <Hero />
      <Stats />
      <Origin />
      <VisionMission />
      <Pillars />
      <SDGs />
    </>
  );
}

/* ───────────────────────── HERO ───────────────────────── */
function Hero() {
  return (
    <section className="relative isolate flex min-h-[60svh] flex-col justify-end overflow-hidden bg-background pt-32 pb-16 md:min-h-[68svh] md:pt-36 md:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-[0.5] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#0015FF]/[0.10] blur-[180px]"
      />

      <div className="container-wide">
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
          <span className="h-px w-8 bg-white/40" />
          About Invollv Labs
        </div>
        <h1
          className="mt-8 max-w-5xl font-display tracking-[-0.02em] text-white"
          style={{ fontSize: "clamp(2.75rem, 7vw, 6rem)", lineHeight: "0.95" }}
        >
          Cameroon has talent.
          <br />
          <span className="text-white/45">
            We&apos;re building the
          </span>{" "}
          <span className="italic text-brand">infrastructure.</span>
        </h1>
        <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">
          Invollv Labs is the structured, affordable, Cameroonian academy for
          design, no-code and digital skills. We exist because the next
          generation of African builders deserves better than YouTube tutorials
          and overpriced foreign bootcamps.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── STATS strip ───────────────────────── */
function Stats() {
  const stats = [
    { v: "65%", l: "Cameroonians under 25" },
    { v: "2026", l: "Year founded" },
    { v: "30", l: "Cohort 01 seats" },
    { v: "Buea", l: "Built in Cameroon" },
  ];
  return (
    <div className="border-y border-white/[0.06]">
      <div className="container-wide grid grid-cols-2 gap-y-10 py-12 md:grid-cols-4 md:gap-y-0">
        {stats.map((s) => (
          <div key={s.l} className="flex flex-col gap-2">
            <p className="font-display text-3xl leading-none tracking-tight text-white sm:text-4xl">
              {s.v}
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-white/50">
              {s.l}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── ORIGIN ───────────────────────── */
function Origin() {
  return (
    <Section className="relative overflow-hidden">
      <div className="container-wide">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand">
              Origin
            </span>
            <h2 className="mt-5 font-display text-3xl leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              How Labs <span className="italic text-brand">was born.</span>
            </h2>
          </div>

          <div className="space-y-7 text-[15px] leading-[1.75] text-white/70 sm:text-base lg:col-span-8">
            <p>
              Foreign bootcamps cost millions of XAF and never mentioned Mobile
              Money, Wise transfers, or the SMEs across town that desperately
              needed a designer.
            </p>
            <p>
              YouTube taught tools but never careers — no feedback, no
              community, no path. Universities were stuck a decade behind the
              tools clients actually pay for today.
            </p>
            <p>
              So we built the structured, affordable, Cameroonian alternative.
              A real lab in Buea. Working mentors in the room. Real client work
              from week one. Real outcomes — measured in portfolios, paying
              clients, and lives that change shape inside a single cohort.
            </p>
            <p className="font-display text-2xl leading-snug tracking-tight text-white sm:text-3xl">
              Invollv Labs is the bridge. From zero to builder. From local to
              global. <span className="italic text-brand">Without leaving home.</span>
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────── VISION & MISSION ───────────────────────── */
function VisionMission() {
  const items = [
    {
      label: "Vision",
      body: "To make Cameroon a digital innovation hub by empowering a generation of globally competitive builders.",
    },
    {
      label: "Mission",
      body: "Research-backed digital skills education that takes Cameroonians from complete beginners to professional creators.",
    },
  ];
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {items.map((m) => (
            <li
              key={m.label}
              className="grid grid-cols-1 gap-6 py-14 md:grid-cols-12 md:gap-12 md:py-20"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand md:col-span-3">
                {m.label}
              </span>
              <p
                className="font-display text-3xl leading-[1.1] tracking-tight text-white md:col-span-9 md:text-5xl"
                style={{ letterSpacing: "-0.015em" }}
              >
                {m.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ───────────────────────── PILLARS ───────────────────────── */
function Pillars() {
  const items = [
    {
      icon: Compass,
      title: "We experiment.",
      body: "Every cohort tests new formats, tools and curriculum. Not a textbook — a working lab.",
    },
    {
      icon: Eye,
      title: "We build in public.",
      body: "Students ship work to real clients during the course. Our portfolio is collective.",
    },
    {
      icon: Heart,
      title: "We care, deliberately.",
      body: "Mentorship is not a feature. It is the product. We invest in every student.",
    },
  ];
  return (
    <Section className="relative overflow-hidden border-t border-white/[0.06]">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Why a 'Lab'"
          title={
            <>
              What makes Labs a{" "}
              <span className="italic text-brand">laboratory.</span>
            </>
          }
          description="Most academies behave like schools. We behave like a research lab — built around making, testing, learning."
          className="max-w-3xl"
        />
        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2">
          {items.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="group relative bg-background p-8 transition-colors hover:bg-white/[0.02] md:p-10"
            >
              <Icon className="h-5 w-5 text-brand" strokeWidth={1.8} />
              <h3 className="mt-8 font-display text-2xl leading-tight tracking-tight text-white sm:text-3xl">
                {title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ───────────────────────── SDGs ───────────────────────── */
function SDGs() {
  const goals = [
    {
      n: "04",
      title: "Quality Education",
      body: "Accessible, high-quality digital education for every Cameroonian.",
    },
    {
      n: "08",
      title: "Decent Work",
      body: "Skills that unlock remote work and reduce youth unemployment.",
    },
    {
      n: "09",
      title: "Innovation",
      body: "Building Cameroon's digital infrastructure through skilled creators.",
    },
    {
      n: "10",
      title: "Reduced Inequalities",
      body: "Breaking barriers — no prior experience or wealth required.",
    },
    {
      n: "17",
      title: "Partnerships",
      body: "Networks that compound knowledge and opportunity.",
    },
  ];
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <SectionHeading
          eyebrow="SDG alignment"
          title={
            <>
              Built for impact,{" "}
              <span className="italic text-brand">not just income.</span>
            </>
          }
          description="Invollv Labs aligns with five UN Sustainable Development Goals — and we measure ourselves against them."
          className="max-w-3xl"
        />
        <ul className="mt-14 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {goals.map((g) => (
            <li
              key={g.n}
              className="group grid grid-cols-1 gap-3 py-8 transition-colors md:grid-cols-12 md:gap-8 md:py-10"
            >
              <span className="font-display text-sm tracking-wider text-white/40 md:col-span-1 md:text-base">
                SDG {g.n}
              </span>
              <h3 className="font-display text-2xl leading-tight tracking-tight text-white md:col-span-5 md:text-3xl">
                {g.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground md:col-span-6 md:text-base">
                {g.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

