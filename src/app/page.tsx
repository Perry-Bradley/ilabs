import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  CircleDot,
  GraduationCap,
  Hammer,
  Infinity,
  MapPin,
  Quote,
  RefreshCw,
  Rocket,
  Send,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section, SectionHeading } from "@/components/section";
import { CourseCard } from "@/components/course-card";
import { COURSES } from "@/lib/courses";
import { Magnetic } from "@/components/magnetic";
import { ScrollIndicator } from "@/components/scroll-indicator";
import { RevealGroup, RevealItem } from "@/components/reveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HeroVisualMobile />
      <SocialProof />
      <CoursesGrid />
      <HowItWorks />
      <WhoItIsFor />
      <Outcomes />
      <MentorsPreview />
      <Testimonials />
    </>
  );
}

/* ───────────────────────── SHARED ATOMS ───────────────────────── */
function ScribbleArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M4 14c8 0 16 4 22 12s10 18 14 26"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M34 46l8 6 2-10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/* ───────────────────────── HERO ───────────────────────── */
function Hero() {
  return (
    <Section
      bleed
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Background — deep navy radial lift */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,#0A1140_0%,#05071F_45%,var(--background)_100%)]"
      />

      {/* Subtle grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,black_25%,transparent_80%)]"
      />

      {/* Soft brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#0015FF]/[0.08] blur-[180px]"
      />

      <div className="container-wide flex flex-1 flex-col pb-8 pt-28 md:pb-10 md:pt-32">
        {/* Main content — vertically centered between nav and scroll arrow */}
        <div className="flex flex-1 items-center">
          <div className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="hero-fade inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/[0.06] px-3 py-1 text-xs font-medium text-white/85 backdrop-blur" style={{ animationDelay: "0ms" }}>
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-yellow-400" />
              </span>
              Now enrolling · Cohort 01
            </div>

            <h1 className="hero-rise mt-10 font-display text-[46px] leading-[1.05] tracking-tight text-foreground sm:mt-12 sm:text-6xl md:text-7xl" style={{ animationDelay: "120ms" }}>
              Where Learners
              <span className="block">
                become <span className="italic text-brand">builders.</span>
              </span>
            </h1>
            <p className="hero-rise mt-9 max-w-xl text-balance text-base leading-[1.7] text-white/65 sm:mt-10 sm:text-lg" style={{ animationDelay: "240ms" }}>
              <span className="font-medium text-brand">Invollv Labs</span> is where Cameroonians learn to design, build, and
              ship digital products that compete on the global stage. No prior
              experience needed.
            </p>

            <div className="hero-rise relative mt-12 flex flex-nowrap items-center gap-3 sm:mt-14" style={{ animationDelay: "360ms" }}>
              <Magnetic strength={0.4}>
                <Link
                  href="/apply"
                  className="group inline-flex items-center gap-1 rounded-full bg-foreground py-1.5 pl-4 pr-1.5 text-sm font-medium text-background transition-colors hover:bg-white/90 sm:pl-6"
                >
                  Apply now
                  <span className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45 sm:h-10 sm:w-10">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Magnetic>
              <Magnetic strength={0.3}>
                <Link
                  href="/courses"
                  className="group inline-flex items-center gap-1 rounded-full border border-white/20 bg-transparent py-1.5 pl-4 pr-1.5 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.05] sm:pl-6"
                >
                  Browse courses
                  <span className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-foreground transition-transform duration-300 group-hover:rotate-45 sm:h-10 sm:w-10">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Magnetic>
            </div>

            <ul className="hero-rise mt-14 grid grid-cols-2 gap-x-6 gap-y-5 text-sm text-white/60 sm:mt-16 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8" style={{ animationDelay: "480ms" }}>
              {[
                { icon: MapPin, label: "Based in Buea" },
                { icon: Users, label: "Physical classes" },
                { icon: Infinity, label: "Lifetime mentorship" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2.2} />
                  <span className="truncate">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-fade hidden lg:col-span-5 lg:block" style={{ animationDelay: "300ms" }}>
            <HeroVisual />
          </div>
          </div>
        </div>

        {/* Scroll indicator — sits at viewport bottom */}
        <div className="hero-fade flex justify-center pt-12 md:pt-16" style={{ animationDelay: "700ms" }}>
          <ScrollIndicator />
        </div>
      </div>
    </Section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div
        aria-hidden
        className="absolute -inset-4 -z-10 rounded-[32px] bg-[radial-gradient(ellipse_at_top,rgba(0,21,255,0.18),transparent_70%)] blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-card shadow-[0_20px_60px_-30px_rgba(0,21,255,0.30)] backdrop-blur-xl">
        {/* Top status bar — terminal style */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
            labs · live
          </p>
          <span className="flex items-center gap-1.5 text-[10px] text-yellow-400/85">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-yellow-400" />
            </span>
            online
          </span>
        </div>

        <div className="space-y-3 p-4">
          {/* Prompt bubble */}
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">
              prompt
            </p>
            <p className="mt-1 text-sm text-white/85">
              How do I land my first design client?
            </p>
          </div>

          {/* Response bubble */}
          <div className="rounded-xl border border-[#0015FF]/30 bg-[#0015FF]/[0.06] p-3">
            <div className="flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-md bg-white/10 ring-1 ring-white/15">
                <svg
                  viewBox="0 0 8 12"
                  className="h-3 w-2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <rect x="3" y="0" width="2" height="7" rx="0.6" fill="#FFFFFF" />
                  <circle cx="4" cy="10" r="1.5" fill="#0015FF" />
                </svg>
              </span>
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                labs · mentor
              </p>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-[92%] rounded-full bg-white/15" />
              <div className="h-1.5 w-[78%] rounded-full bg-white/12" />
              <div className="h-1.5 w-[58%] rounded-full bg-white/10" />
            </div>
          </div>

          {/* Mini stat row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { v: "100", l: "students" },
              { v: "6", l: "courses" },
              { v: "24/7", l: "mentor" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-lg border border-white/[0.05] bg-white/[0.02] px-2.5 py-2"
              >
                <p className="font-display text-base leading-none text-foreground">
                  {s.v}
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-wider text-white/40">
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* HeroVisual on mobile/tablet — appears after user scrolls past the hero */
function HeroVisualMobile() {
  return (
    <section className="relative overflow-hidden bg-background pb-16 pt-12 lg:hidden">
      <div className="container-wide">
        <HeroVisual />
      </div>
    </section>
  );
}

/* ───────────────────────── SOCIAL PROOF ───────────────────────── */
function SocialProof() {
  const stats = [
    { num: "30+", label: "Students trained" },
    { num: "6", label: "Live courses" },
    { num: "100%", label: "Mentor-led" },
    { num: "July", label: "Cohort 01 launch" },
  ];
  return (
    <div className="border-y border-white/[0.06]">
      <div className="container-wide flex flex-col items-center justify-between gap-6 py-6 md:flex-row">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Built in Buea, Cameroon — for Africa.
        </p>
        <div className="grid w-full grid-cols-2 gap-x-10 gap-y-3 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-10">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline gap-2">
              <span className="font-display text-xl text-foreground">{s.num}</span>
              <span className="text-xs text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── COURSES GRID ───────────────────────── */
function CoursesGrid() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Courses"
            title={
              <>
                Skills{" "}
                <span className="italic text-brand">in demand.</span>
              </>
            }
            description="Every course is built around one question: what does this skill unlock for you?"
            className="max-w-xl"
          />
          <Button asChild variant="outline" size="lg" className="self-start sm:self-end">
            <Link href="/courses">
              See all courses <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <RevealGroup
          stagger={0.06}
          delayChildren={0.05}
          className="mt-14 divide-y divide-white/[0.06] border-y border-white/[0.06]"
        >
          {COURSES.slice(0, 6).map((c, i) => {
            const enrolling = c.status === "enrolling";
            return (
              <RevealItem key={c.slug}>
                <Link
                  href={`/courses/${c.slug}`}
                  className="group relative grid grid-cols-1 gap-3 py-10 transition-colors md:grid-cols-12 md:gap-8 md:py-14"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-[-1rem] inset-y-0 -z-10 bg-[radial-gradient(ellipse_60%_120%_at_50%_50%,rgba(0,21,255,0.06),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="font-display text-sm tracking-wider text-white/40 md:col-span-1 md:text-base">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="md:col-span-5">
                    <h3 className="font-display text-3xl leading-[1.05] tracking-tight text-white transition-colors duration-500 group-hover:text-brand sm:text-4xl md:text-5xl">
                      {c.name}
                    </h3>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground md:hidden">
                      <span>{c.duration}</span>
                      <span>·</span>
                      <span>{c.level}</span>
                      <span>·</span>
                      <span className={enrolling ? "text-yellow-300" : "text-red-300"}>
                        {enrolling ? "Enrolling" : "Coming soon"}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground md:col-span-4 md:text-base">
                    {c.short}
                  </p>
                  <div className="hidden items-start justify-end pt-1 md:col-span-2 md:flex">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] text-white/55 transition-colors duration-500 group-hover:text-brand">
                      Course details
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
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
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </Section>
  );
}

/* ───────────────────────── HOW IT WORKS ───────────────────────── */
function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Apply",
      desc: "Fill out the short application. We review every one personally and respond within 48 hours.",
      icon: Send,
    },
    {
      n: "02",
      title: "Learn",
      desc: "Attend physical classes in the Buea lab. Concept → demo → practice → mentor feedback.",
      icon: GraduationCap,
    },
    {
      n: "03",
      title: "Build",
      desc: "Complete 3–5 real portfolio projects. Present and defend your capstone before graduation.",
      icon: Hammer,
    },
    {
      n: "04",
      title: "Grow",
      desc: "Join the alumni network. Get lifetime mentor access. Earn. Keep building. Give back.",
      icon: TrendingUp,
    },
  ];
  return (
    <Section>
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title={
            <>
              Here's <span className="italic">exactly</span> what to expect.
            </>
          }
          description="No hidden surprises. This is how we run every cohort, from application to alumni."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ n, title, desc, icon: Icon }) => (
            <div
              key={n}
              className="group relative bg-card p-7 transition-colors hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl text-brand">{n}</span>
                <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
              </div>
              <h3 className="mt-8 font-display text-2xl leading-tight tracking-tight text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────── WHO IT'S FOR ───────────────────────── */
function WhoItIsFor() {
  const personas = [
    {
      icon: GraduationCap,
      label: "University students",
      quote: "I want to earn while I study and have a portfolio before I graduate.",
    },
    {
      icon: Award,
      label: "Recent graduates",
      quote: "My degree didn't teach Figma or Webflow. Labs does — in months.",
    },
    {
      icon: Briefcase,
      label: "Young professionals",
      quote: "I want to add digital skills to my career and unlock remote income.",
    },
    {
      icon: RefreshCw,
      label: "Career changers",
      quote: "I'm done with my old field. I want to build things and work for myself.",
    },
    {
      icon: Rocket,
      label: "Entrepreneurs",
      quote: "I want to design and build my own product without hiring every time.",
    },
  ];
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="Who Labs is for"
          title="Built for ambitious people aged 18–35."
          description="Five archetypes we see again and again — find yourself below."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {personas.map(({ icon: Icon, label, quote }) => (
            <div
              key={label}
              className="group flex flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:bg-white/[0.04]"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                &ldquo;{quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────── OUTCOMES ───────────────────────── */
function Outcomes() {
  const grad = [
    
    "Confident tool proficiency",
    "Digital + physical certificate",
    "LinkedIn profile optimised",
    "Alumni community access",
  ];
  const sixMonths = [
    "First freelance client or job offer",
    "$500+/month income from skills",
    "Lifetime mentor for guidance",
    "3–5 real portfolio projects",
  ];
  const stats = [
    { n: "3–5", label: "Portfolio projects built" },
    { n: "$500+", label: "Avg freelance income / mo" },
    { n: "100%", label: "Students certified" },
    { n: "∞", label: "Mentor access" },
  ];
  return (
    <Section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0015FF]/[0.06] blur-[180px]"
      />
      <div className="container-wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Outcomes"
              title={<>What you&apos;ll walk away with.</>}
            />

            <div className="mt-10 grid gap-8 sm:grid-cols-2 sm:gap-6">
              <div>
                <Badge className="bg-yellow-500/15 text-yellow-300 ring-1 ring-yellow-500/25">
                  By graduation
                </Badge>
                <ul className="mt-4 space-y-3">
                  {grad.map((g) => (
                    <li key={g} className="flex items-start gap-3 text-foreground">
                      <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-md bg-yellow-500/20 ring-1 ring-yellow-500/30">
                        <Check className="h-3 w-3 text-yellow-300" />
                      </span>
                      <span className="text-sm">{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Badge className="bg-red-500/15 text-red-300 ring-1 ring-red-500/25">
                  Within 3 months
                </Badge>
                <ul className="mt-4 space-y-3">
                  {sixMonths.map((g) => (
                    <li key={g} className="flex items-start gap-3 text-foreground">
                      <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-md bg-red-500/20 ring-1 ring-red-500/30">
                        <Check className="h-3 w-3 text-red-300" />
                      </span>
                      <span className="text-sm">{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <RevealGroup
              stagger={0.1}
              delayChildren={0.1}
              className="grid grid-cols-2 gap-x-4 gap-y-10"
            >
              {stats.map((s, i) => (
                <RevealItem key={s.label}>
                  <div
                    className={`relative h-full overflow-hidden rounded-2xl border border-white/10 bg-card p-7 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_30px_60px_-30px_rgba(0,21,255,0.35)] ${
                      i === 0 || i === 3 ? "sm:translate-y-6" : ""
                    }`}
                  >
                    <p className="font-display text-5xl leading-none tracking-tight text-brand">
                      {s.n}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
                    <CircleDot className="absolute right-4 top-4 h-4 w-4 text-white/20" />
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ───────────────────────── MENTORS PREVIEW ───────────────────────── */
function MentorsPreview() {
  const mentors = [
    {
      name: "Lead UX Mentor",
      role: "Senior Product Designer",
      bio: "Designs SaaS interfaces for African fintech and global startups. Brings live client work into every session.",
      tags: ["Figma", "UX Design", "Prototyping"],
    },
    {
      name: "Webflow Mentor",
      role: "No-code Web Professional",
      bio: "Builds high-converting Webflow sites for ambitious brands. Webflow Expert certified.",
      tags: ["Webflow", "Brand", "CMS"],
    },
    {
      name: "SEO Mentor",
      role: "SEO Consultant · 7+ years",
      bio: "Helped African SaaS and ecommerce brands rank for high-intent terms.",
      tags: ["SEO", "WordPress", "Content"],
    },
  ];
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Meet the mentors"
            title="Taught by practitioners, not professors."
            description="Every Invollv Labs mentor is actively working in the field — bringing live client work into class."
            className="max-w-xl"
          />
          <Button asChild variant="outline" size="lg">
            <Link href="/mentors">
              Meet all mentors <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <RevealGroup
          stagger={0.1}
          delayChildren={0.05}
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {mentors.map((m) => (
            <RevealItem key={m.name}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_30px_60px_-25px_rgba(0,21,255,0.30)]">
                <div className="flex items-center gap-3">
                  <div
                    className="h-12 w-12 rounded-full bg-gradient-to-br from-brand to-[#8A95FF] ring-2 ring-card"
                    aria-hidden
                  />
                  <div>
                    <p className="font-semibold text-foreground">{m.name}</p>
                    <p className="text-xs text-muted-foreground">{m.role}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {m.bio}
                </p>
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
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}

/* ───────────────────────── TESTIMONIALS ───────────────────────── */
function Testimonials() {
  const quotes = [
    {
      quote:
        "I had no design background. By month three I was getting paid client work from Fiverr — and the mentor reviewed my proposals before I sent them.",
      name: "Cohort 01 student",
      role: "Now freelancing on Fiverr",
    },
    {
      quote:
        "The Buea lab energy is unmatched. Studying with serious peers, every week, with a mentor in the room — it changes how seriously you take yourself.",
      name: "Cohort 01 student",
      role: "Junior product designer",
    },
    {
      quote:
        "What I appreciate is the Cameroonian context. Pricing in XAF, advice on Wise and Mobile Money — small things that no foreign bootcamp ever teaches.",
      name: "Cohort 01 student",
      role: "Freelance brand designer",
    },
  ];
  return (
    <Section>
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="Stories"
          title="What our students say."
          description="Voices from the first cohort. Real names will replace placeholders as cohort 01 graduates."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {quotes.map((t, i) => (
            <figure
              key={i}
              className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-7"
            >
              <Quote className="h-6 w-6 text-brand/30" />
              <blockquote className="mt-5 flex-1 text-balance text-base leading-relaxed text-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand/30 to-brand/60" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-red-400 text-red-400"
                    />
                  ))}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}

