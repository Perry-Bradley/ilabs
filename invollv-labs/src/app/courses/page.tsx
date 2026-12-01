import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Clock, Signal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import {
  COURSES,
  ENROLLING_COURSES,
  COMING_SOON_COURSES,
} from "@/lib/courses";

export const metadata: Metadata = {
  title: "Courses, Invollv Labs",
  description:
    "Every course at Invollv Labs is built around one question: what does this skill unlock for you?",
};

export default function CoursesPage() {
  return (
    <>
      <Hero />
      <CoursesGrid />
      <ComingSoon />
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
      description={`${ENROLLING_COURSES.length} programmes enrolling now, ${COMING_SOON_COURSES.length} on the way. Every course is built around one question: what does this skill unlock for you?`}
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
            description={`${COURSES.length} programmes across design, development, marketing and data.`}
            className="max-w-xl"
          />
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {ENROLLING_COURSES.length} enrolling now
          </div>
        </div>

        {/* Editorial numbered list */}
        <ul className="mt-16 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {COURSES.map((c, i) => {
            const enrolling = c.status === "enrolling";
            const inner = (
              <>
                  {/* Hover bg wash */}
                  {enrolling && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-[-1rem] inset-y-0 -z-10 bg-[radial-gradient(ellipse_60%_120%_at_50%_50%,rgba(0,21,255,0.06),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  )}
                  {/* See details (mobile only) — plain text, tone matches the index number */}
                  <div className="absolute right-0 top-10 md:hidden">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium tracking-wide text-white/40">
                      {enrolling ? (
                        <>
                          See details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        "Coming soon"
                      )}
                    </span>
                  </div>

                  {/* Index */}
                  <span className="font-display text-sm tracking-wider text-white/40 md:col-span-1 md:text-base">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Title */}
                  <div className="md:col-span-5">
                    <h3 className="font-display text-3xl leading-[1.05] tracking-tight text-white transition-colors duration-500 group-hover:text-brand sm:text-4xl md:text-5xl">
                      {c.name}
                    </h3>

                    {/* Mobile-only meta + tags + cta, under title */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground md:hidden">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3 w-3" /> {c.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Signal className="h-3 w-3" /> {c.level}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          enrolling ? "text-emerald-400" : "text-yellow-300"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            enrolling ? "bg-emerald-400" : "bg-yellow-400"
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

                  {/* Right rail, "Course details" + arrow inline */}
                  <div className="hidden items-start justify-end pt-1 md:col-span-2 md:flex">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] text-white/55 transition-colors duration-500 group-hover:text-brand">
                      {enrolling ? (
                        <>
                          Course details
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      ) : (
                        "Coming soon"
                      )}
                    </span>
                  </div>

                  {/* Tags row, spans full width on desktop, below title on mobile */}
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
              </>
            );
            return (
              <li key={c.slug}>
                {enrolling ? (
                  <Link
                    href={`/courses/${c.slug}`}
                    className="group relative grid grid-cols-1 gap-3 py-10 transition-colors md:grid-cols-12 md:gap-8 md:py-14"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="group relative grid cursor-default grid-cols-1 gap-3 py-10 opacity-50 md:grid-cols-12 md:gap-8 md:py-14">
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

function ComingSoon() {
  return (
    <Section id="coming-soon">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="On the way"
          title={
            <>
              Courses <span className="italic text-brand">coming soon.</span>
            </>
          }
          description="Programmes we're building next. Join the waitlist and we'll email you the moment a cohort opens."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMING_SOON_COURSES.map((c) => (
            <div
              key={c.slug}
              className="group relative flex cursor-default flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-card p-7 opacity-60 saturate-[0.8]"
            >
              <span
                aria-hidden
                className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${c.gradient} opacity-60`}
              />

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-400/25 bg-yellow-500/[0.06] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-yellow-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-yellow-400" />
                  </span>
                  Coming soon
                </span>
                <span className="text-[10px] uppercase tracking-wider text-white/40">
                  {c.duration}
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl leading-tight tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-3xl">
                {c.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {c.short}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {c.tools.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[11px] font-medium text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/[0.06] pt-5">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/55">
                  {c.category} · {c.level}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-yellow-300/80">
                  Coming soon
                </span>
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
          <SectionEyebrow className="mx-auto">Need help choosing?</SectionEyebrow>
          <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
            Not sure which course is right for you?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Tell us about your background and what you want to build, and we&apos;ll
            recommend the right programme.
          </p>

          <div className="mt-8">
            <Button asChild size="lg" className="h-12 bg-brand px-6 text-base text-brand-foreground hover:bg-[#4B5BFF] shadow-brand">
              <Link href="/contact">
                Talk to us <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
