import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  Check,
  Compass,
  GraduationCap,
  Hammer,
  Heart,
  MessageCircle,
  Send,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";

export const metadata: Metadata = {
  title: "How it works — Invollv Labs",
  description: "Here's exactly what to expect from your Invollv Labs journey.",
};

const STEPS = [
  { n: "01", icon: Send, title: "Apply", body: "Fill out the short application. We review every one personally and respond within 48 hours.", detail: "Application reviewed by a human, not an algorithm. We're looking for ambition and clarity, not credentials." },
  { n: "02", icon: Check, title: "Enrol", body: "Accept your offer. Pay your course fee (one-time or monthly plan). Receive welcome pack and schedule.", detail: "Mobile money, bank transfer, all accepted. You'll receive a welcome PDF, schedule, and access to the cohort chat." },
  { n: "03", icon: GraduationCap, title: "Learn", body: "Attend physical classes in the Buea lab. Concept → demo → practice → mentor feedback every session.", detail: "Twice-weekly sessions of 3 hours. Built-in study groups. WhatsApp + Discord active throughout the course." },
  { n: "04", icon: Hammer, title: "Build", body: "Complete 3–5 real portfolio projects. Weekly mentor review sessions.", detail: "Real briefs from real clients. Your portfolio grows in real-time, not after." },
  { n: "05", icon: Award, title: "Graduate", body: "Defend your capstone. Receive digital + physical certificate. LinkedIn session included.", detail: "Capstone defence in front of a panel. Public showcase. LinkedIn + freelancing platform setup." },
  { n: "06", icon: Heart, title: "Keep growing", body: "Lifetime alumni access. Mentor office hours. 50% discount on future courses.", detail: "Alumni community for life. 3/6/12 month follow-ups. First-look at new programmes." },
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero />
      <Timeline />
      <ClassSession />
      <Accountability />
      <Graduation />
      <CTA />
    </>
  );
}

function Hero() {
  return (
    <Section className="relative overflow-hidden" bleed>
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />
      <div className="container-wide pt-20 pb-12 md:pt-28 md:pb-16 text-center">
        <SectionEyebrow className="mx-auto">The journey</SectionEyebrow>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
          Here's <span className="gradient-text italic">exactly</span> <br />
          what to expect.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          No hidden surprises. This is how we run every cohort — from the moment
          you apply, through graduation, and into the rest of your career.
        </p>
      </div>
    </Section>
  );
}

function Timeline() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl">
          <ol className="relative">
            <div className="absolute left-[18px] top-2 bottom-2 w-px bg-border" />
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const last = i === STEPS.length - 1;
              return (
                <li key={s.n} className="relative pb-12 pl-14 last:pb-0">
                  <span
                    className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-4 border-secondary ${
                      last ? "bg-emerald-500" : "bg-brand"
                    } text-white shadow-sm`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm text-brand">{s.n}</span>
                    <h3 className="font-display text-2xl text-foreground">{s.title}</h3>
                  </div>
                  <p className="mt-3 text-base text-foreground/80">{s.body}</p>
                  <div className="mt-4 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
                    {s.detail}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}

function ClassSession() {
  const phases = [
    { n: "30%", title: "Concept", body: "Mentor introduces the day's topic. Theory explained with real-world examples. Monthly guest speakers from across the industry." },
    { n: "70%", title: "Practice", body: "Hands-on project time. Students work on guided tasks. Mentor circulates and gives live feedback. This is where most of the learning happens.", highlight: true },
    { n: "Wrap", title: "Review & feedback", body: "Share work with peers. Group critique. Homework assigned for the next session — always project-based, never busywork.", color: "emerald" as const },
  ];
  return (
    <Section>
      <div className="container-wide">
        <SectionHeading
          eyebrow="Inside a session"
          title={
            <>
              A typical class is built around <br />
              <span className="italic text-brand">making, not lecturing.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {phases.map((p) => (
            <div
              key={p.title}
              className={`relative rounded-2xl border p-7 transition-all ${
                p.highlight
                  ? "border-brand bg-brand text-white shadow-brand"
                  : "border-border bg-card"
              }`}
            >
              <p className={`text-xs font-semibold uppercase tracking-wider ${
                p.highlight ? "text-white/85" : p.color === "emerald" ? "text-emerald-300" : "text-brand"
              }`}>
                Phase · {p.n}
              </p>
              <h3 className={`mt-3 font-display text-2xl leading-tight ${
                p.highlight ? "text-white" : "text-foreground"
              }`}>
                {p.title}
              </h3>
              <p className={`mt-3 text-sm leading-relaxed ${
                p.highlight ? "text-white/85" : "text-muted-foreground"
              }`}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Accountability() {
  const items = [
    { icon: Users, title: "Peer accountability partners", body: "Paired with a study buddy at enrolment. You become each other's first line of support." },
    { icon: MessageCircle, title: "Always-on cohort chat", body: "WhatsApp + Discord groups active throughout the course for Q&A and momentum." },
    { icon: Check, title: "Attendance tracking", body: "Early warning system for students who fall behind — no one slips through the cracks." },
    { icon: Heart, title: "Mentor check-ins", body: "Personal milestone calls. Emotional support is as important as technical." },
  ];
  return (
    <Section className="border-t border-white/[0.06] bg-brand/[0.04]">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Accountability"
              title={
                <>
                  We're invested in your <br />
                  <span className="italic text-brand">completion.</span>
                </>
              }
              description="We target a 75%+ completion rate — and we work hard for every percentage point. Here's how."
            />
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-3 sm:grid-cols-2">
              {items.map(({ icon: Icon, title, body }) => (
                <li key={title} className="rounded-2xl border border-border bg-card p-6">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Graduation() {
  const cards = [
    { icon: Check, title: "Complete the programme", body: "Attend all sessions (reasonable absences are noted). Engage in cohort life." },
    { icon: Hammer, title: "Build the portfolio", body: "Ship 3–5 real projects through the course. Mentor-reviewed at every stage." },
    { icon: Compass, title: "Defend your capstone", body: "Present your final project to a mentor panel. Receive structured feedback." },
  ];
  return (
    <Section>
      <div className="container-wide">
        <SectionHeading align="center" eyebrow="Graduation" title="What it takes to graduate." description="Three clear standards — not arbitrary grades." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-7">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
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

function CTA() {
  return (
    <Section className="bg-ink text-white" bleed>
      <div className="container-wide py-20 md:py-24 text-center">
        <h2 className="font-display text-5xl leading-[1.04] tracking-tight text-balance text-white sm:text-6xl">
          You know the path. <br />
          <span className="gradient-text italic">Take the first step.</span>
        </h2>
        <div className="mt-9">
          <Button asChild size="lg" className="h-12 bg-white px-6 text-base text-[#02030E] hover:bg-white/90">
            <Link href="/apply">
              Apply now <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
