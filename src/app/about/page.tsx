import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Compass, Eye, Heart, Languages, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";

export const metadata: Metadata = {
  title: "About — Invollv Labs",
  description: "65% of Cameroon's population is under 25. We're preparing them for the future of work.",
};

export default function AboutPage() {
  return (
    <>
      <Hero />
      <Origin />
      <VisionMission />
      <LabsPillars />
      <SDGs />
      <CTA />
    </>
  );
}

function Hero() {
  return (
    <Section className="bg-ink text-white relative overflow-hidden" bleed>
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-[0.06]" />
      <div aria-hidden className="absolute -top-40 left-1/2 -z-10 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-brand/30 blur-[160px]" />

      <div className="container-wide py-24 md:py-32 text-center">
        <SectionEyebrow className="mx-auto border-white/15 bg-white/[0.04] text-white/85">
          About Invollv Labs
        </SectionEyebrow>
        <h1 className="mx-auto mt-7 max-w-4xl font-display text-5xl leading-[1.04] tracking-tight text-balance text-white sm:text-6xl md:text-[80px]">
          <span className="text-white/55">65% of Cameroon's</span>
          <br />
          population is{" "}
          <span className="gradient-text italic">under 25.</span>
          <br />
          <span className="text-white/55">We're preparing them for the future of work.</span>
        </h1>
      </div>
    </Section>
  );
}

function Origin() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionEyebrow>Origin</SectionEyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              How Invollv Labs <span className="italic text-brand">was born.</span>
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground/80">
              <p>
                Cameroon has talent. We watched it. We knew it. What was missing
                wasn't ability — it was access to structured, world-class
                digital training designed for the African builder.
              </p>
              <p>
                Foreign bootcamps cost millions of XAF and never mentioned
                Mobile Money, Wise transfers, or the SMEs across town that
                desperately needed a designer. YouTube taught tools but not
                careers — no feedback, no community, no path. Universities
                were stuck decades behind the tools clients pay for today.
              </p>
              <p>
                So we built the structured, affordable, Cameroonian alternative.
                A real lab in Buea. Real mentors in the room. Real client work
                from day one. Real outcomes — measured in portfolios, paying
                clients, and lives that change shape inside a single cohort.
              </p>
              <p>
                Invollv Labs is the bridge. From zero to builder. From local to
                global. From talent to career — without leaving home.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#0A0A0F] via-[#1E2147] to-[#0015FF]">
              <div className="absolute inset-0 bg-grid opacity-10" />
              <div className="absolute inset-6 flex flex-col justify-end gap-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">Founded</p>
                <p className="font-display text-6xl text-white">2026</p>
                <p className="text-sm text-white/65">in Buea, Cameroon</p>
                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 text-white/80">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50">Cohort 01</p>
                    <p className="mt-1.5 text-sm font-semibold">30 students</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50">Year-1 goal</p>
                    <p className="mt-1.5 text-sm font-semibold">120 graduates</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function VisionMission() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-brand/[0.08] p-8 md:p-10">
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/30 blur-3xl"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Our vision
            </p>
            <p className="relative mt-6 text-2xl leading-snug tracking-tight text-foreground sm:text-[28px]">
              To transform Cameroon into a digital innovation hub by empowering{" "}
              <span className="font-semibold text-brand">
                10 million+ Cameroonians
              </span>{" "}
              with cutting-edge no-code and AI skills — creating a generation of
              globally competitive builders driving sustainable economic growth
              from local soil.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-emerald-400/30 bg-emerald-500/[0.06] p-8 md:p-10">
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/25 blur-3xl"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
              Our mission
            </p>
            <p className="relative mt-6 text-2xl leading-snug tracking-tight text-foreground sm:text-[28px]">
              To bridge the gap between aspiration and achievement with{" "}
              <span className="font-semibold text-emerald-300">
                research-backed
              </span>{" "}
              digital skills education that takes Cameroonians from complete
              beginners to professional creators.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function LabsPillars() {
  const items = [
    { icon: Compass, title: "We experiment", body: "Every cohort tests new formats, new tools, new curriculum. We're not a textbook." },
    { icon: Eye, title: "We build in public", body: "Students ship work to real clients during the course. Our portfolio is collective." },
    { icon: Heart, title: "We care, deliberately", body: "Mentorship is not a feature. It's the product. We invest in every student." },
    { icon: Languages, title: "We're bilingual", body: "Materials and mentors operate in both English and French. African-first." },
  ];
  return (
    <Section>
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="Why a 'Lab'"
          title={
            <>
              What makes Labs a <span className="italic text-brand">laboratory.</span>
            </>
          }
          description="Most academies behave like schools. We behave like a research lab — built around making, testing, learning."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

function SDGs() {
  const goals = [
    { n: "SDG 4", title: "Quality Education", body: "Accessible, high-quality digital education for every Cameroonian.", color: "bg-[#C5192D] text-white" },
    { n: "SDG 8", title: "Decent Work", body: "Skills that unlock high-paying remote work and reduce youth unemployment.", color: "bg-[#A21942] text-white" },
    { n: "SDG 9", title: "Innovation", body: "Building Cameroon's digital infrastructure through skilled creators.", color: "bg-[#FD6925] text-white" },
    { n: "SDG 10", title: "Reduced Inequalities", body: "Breaking barriers — no prior experience or wealth required.", color: "bg-[#DD1367] text-white" },
    { n: "SDG 17", title: "Partnerships", body: "Building networks that compound knowledge and opportunity.", color: "bg-[#19486A] text-white" },
  ];
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <SectionHeading
          eyebrow="SDG alignment"
          title="Built for impact, not just income."
          description="Invollv Labs aligns with five UN Sustainable Development Goals — and we measure ourselves against them."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {goals.map((g) => (
            <div key={g.n} className="rounded-2xl border border-border bg-card p-6">
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-xs font-semibold ${g.color}`}>
                {g.n}
              </span>
              <h3 className="mt-5 font-display text-base text-foreground">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <Section className="bg-ink text-white" bleed>
      <div className="container-wide py-24 md:py-32 text-center">
        <h2 className="mx-auto max-w-3xl font-display text-5xl leading-[1.04] tracking-tight text-balance text-white sm:text-6xl">
          Skills that ship. Knowledge that lasts. <span className="gradient-text italic">Community that grows.</span>
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-12 bg-white px-6 text-base text-[#02030E] hover:bg-white/90">
            <Link href="/apply">Start your journey <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 border-white/20 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white">
            <Link href="/courses">Explore courses</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
