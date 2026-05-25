import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";
import { CourseCard } from "@/components/course-card";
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
    <Section className="relative overflow-hidden" bleed>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]"
      />
      <div className="container-wide pt-20 pb-12 md:pt-28 md:pb-16 text-center">
        <SectionEyebrow className="mx-auto">Courses</SectionEyebrow>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
          Skills the market is{" "}
          <span className="gradient-text italic">paying for.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Every course is built around one question: what does this skill
          unlock for you in the real world? No filler. No fluff. Just
          career-changing capability.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#all-courses"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-brand px-6 text-base font-semibold text-brand-foreground shadow-brand transition-colors hover:bg-brand/90"
          >
            Browse all courses
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </a>
          <a
            href="#bundles"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-background px-6 text-base font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Find my path
          </a>
        </div>
      </div>
    </Section>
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
            description="7 programmes across design, development and marketing. New courses added every cohort."
            className="max-w-xl"
          />
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Zap className="h-3.5 w-3.5 text-brand" strokeWidth={2.2} />
            {COURSES.filter((c) => c.status === "enrolling").length} enrolling now
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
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
                  : "border-border bg-card hover:border-foreground/15"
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
                    i === 1 ? "text-white/80" : "text-emerald-300"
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
