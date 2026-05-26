import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, Clock, Signal, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { COURSES, BUNDLES } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Courses — Invollv Labs",
  description:
    "Every course at Invollv Labs is built around one question: what does this skill unlock for you?",
};

export default function CoursesPage() {
  return (
    <>
      <Hero />
      <CoursesGrid />
      <Bundles />
      <QuizCTA />
    </>
  );
}

function Hero() {
  return (
    <PageHero
      label="Courses"
      title={
        <>
          Skills the market
          <br />
          <span className="text-white/45">is</span>{" "}
          <span className="italic text-brand">paying for.</span>
        </>
      }
      description="Seven programmes across design, development and marketing. Every course is built around one question: what does this skill unlock for you?"
    />
  );
}

function CoursesGrid() {
  return (
    <Section className="border-t border-white/[0.06]" id="all-courses">
      <div className="container-wide">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="All courses"
            title="Built for builders."
            description="7 programmes across design, development and marketing."
            className="max-w-xl"
          />
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Zap className="h-3.5 w-3.5 text-brand" strokeWidth={2.2} />
            {COURSES.filter((c) => c.status === "enrolling").length} enrolling now
          </div>
        </div>

        {/* Editorial numbered list */}
        <ul className="mt-16 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {COURSES.map((c, i) => {
            const enrolling = c.status === "enrolling";
            return (
              <li key={c.slug}>
                <Link
                  href={`/courses/${c.slug}`}
                  className="group relative grid grid-cols-1 gap-3 py-10 transition-colors md:grid-cols-12 md:gap-8 md:py-14"
                >
                  {/* Hover bg wash */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-[-1rem] inset-y-0 -z-10 bg-[radial-gradient(ellipse_60%_120%_at_50%_50%,rgba(0,21,255,0.06),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Index */}
                  <span className="font-display text-sm tracking-wider text-white/40 md:col-span-1 md:text-base">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Title */}
                  <div className="md:col-span-5">
                    <h3 className="font-display text-3xl leading-[1.05] tracking-tight text-white transition-colors duration-500 group-hover:text-brand sm:text-4xl md:text-5xl">
                      {c.name}
                    </h3>

                    {/* Mobile-only meta + tags + cta — under title */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground md:hidden">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3 w-3" /> {c.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Signal className="h-3 w-3" /> {c.level}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          enrolling ? "text-yellow-300" : "text-red-300"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            enrolling ? "bg-yellow-400" : "bg-red-400"
                          }`}
                        />
                        {enrolling ? "Enrolling" : "Coming soon"}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-muted-foreground md:col-span-4 md:text-base">
                    {c.short}
                  </p>

                  {/* Right rail — "Course details" + arrow inline */}
                  <div className="hidden items-start justify-end pt-1 md:col-span-2 md:flex">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] text-white/55 transition-colors duration-500 group-hover:text-brand">
                      Course details
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Tags row — spans full width on desktop, below title on mobile */}
                  <div className="flex flex-wrap items-center gap-1.5 md:col-span-12 md:col-start-2">
                    {c.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/70 transition-colors group-hover:border-brand/30 group-hover:text-brand"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

function Bundles() {
  return (
    <Section id="bundles">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="Learning paths"
          title={
            <>
              Not sure where to start? <br />
              Try a <span className="italic text-brand">pre-designed path.</span>
            </>
          }
          description="Three bundled learning paths that take you from beginner to working professional in a single trajectory."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {BUNDLES.map((b, i) => (
            <div
              key={b.slug}
              className={`relative flex flex-col rounded-2xl border p-7 transition-all hover:-translate-y-0.5 ${
                i === 1
                  ? "border-brand bg-brand text-white shadow-brand"
                  : "border-border bg-card hover:border-white/15"
              }`}
            >
              <Badge
                className={`w-fit ${
                  i === 1
                    ? "bg-white/20 text-white"
                    : "bg-brand-soft text-brand"
                }`}
              >
                Path 0{i + 1}
              </Badge>
              <h3
                className={`mt-5 font-display text-2xl leading-tight ${
                  i === 1 ? "text-white" : "text-foreground"
                }`}
              >
                {b.name}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  i === 1 ? "text-white/80" : "text-muted-foreground"
                }`}
              >
                {b.tagline}
              </p>

              <ul
                className={`mt-6 space-y-2.5 border-t pt-5 ${
                  i === 1 ? "border-white/20" : "border-border"
                }`}
              >
                {b.includes.map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        i === 1 ? "text-white" : "text-brand"
                      }`}
                    />
                    <span className="text-sm">{c}</span>
                  </li>
                ))}
              </ul>

              <div
                className={`mt-7 flex items-center justify-between border-t pt-5 ${
                  i === 1 ? "border-white/20" : "border-border"
                }`}
              >
                <span
                  className={`text-xs font-medium ${
                    i === 1 ? "text-white/80" : "text-yellow-300"
                  }`}
                >
                  {b.saves}
                </span>
                <Link
                  href="/apply"
                  className={`inline-flex items-center gap-1 text-sm font-semibold ${
                    i === 1 ? "text-white" : "text-brand"
                  }`}
                >
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function QuizCTA() {
  return (
    <Section className="border-t border-white/[0.06] bg-brand/[0.04]">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow className="mx-auto">2-minute quiz</SectionEyebrow>
          <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
            Not sure which course is right for you?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Answer five quick questions about your background and goals. We'll
            recommend a course and a payment plan that fits.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="h-12 bg-brand px-6 text-base text-brand-foreground hover:bg-brand/90 shadow-brand">
              <Link href="/apply">
                Take the 2-minute quiz <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
