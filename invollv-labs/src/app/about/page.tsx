import type { Metadata } from "next";
import { Compass, Eye, Heart, Infinity as InfinityIcon } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";

export const metadata: Metadata = {
  title: "About, Invollv Labs",
  description:
    "The founding story of Invollv Labs, why we exist, what we believe, and how we're building Cameroon's digital infrastructure one cohort at a time.",
};

export default function AboutPage() {
  return (
    <>
      <Hero />
      <Stats />
      <FoundingStory />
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
        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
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

/* ───────────────────────── FOUNDING STORY ───────────────────────── */
function FoundingStory() {
  return (
    <Section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0015FF]/[0.06] blur-[180px]"
      />
      <div className="container-wide">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand">
              Founding story
            </span>
            <h2 className="mt-5 font-display text-3xl leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
              How Invollv Labs <span className="italic text-brand">was born.</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-white/55">
              Buea, Cameroon, late 2025. A handful of working designers,
              developers and writers kept being asked the same question by
              juniors around town:
            </p>
            <p className="mt-3 font-display text-xl italic leading-snug text-white sm:text-2xl">
              &ldquo;How do I actually start?&rdquo;
            </p>
          </div>

          <div className="space-y-8 text-[15px] leading-[1.75] text-white/70 sm:text-base lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                01 · The gap we kept hitting
              </h3>
              <p className="mt-4">
                There was no honest path for a young Cameroonian wanting to
                break into digital work. Foreign bootcamps cost millions of
                XAF, taught with American case studies, and never once
                mentioned Mobile Money, Wise transfers, or the SMEs across
                town that desperately needed a designer. YouTube taught
                tools, but never a career, no feedback, no community, no
                accountability. Universities were a decade behind the
                software clients actually pay for today.
              </p>
              <p className="mt-4">
                The talent was clearly here. 65% of the population is under
                25. People were learning Figma in cyber cafés between data
                bundles, watching tutorials at 2× speed, and still ending
                up stuck, because skill alone, without structure, mentorship
                and a real portfolio, doesn&apos;t get you paid.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                02 · Why a &ldquo;lab&rdquo;, not a school
              </h3>
              <p className="mt-4">
                We didn&apos;t want to start an academy. Academies imitate
                universities, fixed curriculum, abstract theory, an exam at
                the end. The thing we needed was the opposite: a working
                lab. A place where working pros bring live client briefs into
                the room. A place where students ship real projects from week
                one, and the feedback comes from someone who shipped the same
                kind of work last month.
              </p>
              <p className="mt-4">
                So we set up the Invollv Lab in Buea: physical classes,
                internet provided, mentors in the room. The structure of a
                programme, the energy of a studio.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                03 · Why we exist today
              </h3>
              <p className="mt-4">
                Invollv Labs exists so that a smart, motivated young
                Cameroonian doesn&apos;t have to choose between leaving the
                country and giving up on a global career. We exist so that
                the design, code and writing the African web runs on can be
                produced, and paid for, locally.
              </p>
              <p className="mt-4">
                We measure ourselves in portfolios shipped, retainers signed,
                first international clients won. Every cohort we run, the
                bar goes up. Every alumnus we keep mentoring after
                graduation is part of the proof.
              </p>
            </div>

            <p className="font-display text-2xl leading-snug tracking-tight text-white sm:text-3xl">
              Invollv Labs is the bridge. From zero to builder. From local to
              global.{" "}
              <span className="italic text-brand">Without leaving home.</span>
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
      body: "Every cohort tests new formats, tools and curriculum. Not a textbook, a working lab.",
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
    {
      icon: InfinityIcon,
      title: "We compound.",
      body: "Mentorship lasts beyond graduation. Alumni keep teaching, the network grows, the value compounds.",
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
          description="Most academies behave like schools. We behave like a research lab, built around making, testing, learning."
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
      body: "Breaking barriers, no prior experience or wealth required.",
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
          description="Invollv Labs aligns with five UN Sustainable Development Goals, and we measure ourselves against them."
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

