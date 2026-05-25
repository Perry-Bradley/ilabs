import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Clock,
  Download,
  Globe,
  GraduationCap,
  Heart,
  Laptop,
  MapPin,
  MessageCircle,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/section";
import { CourseCard } from "@/components/course-card";
import { COURSES, getCourse } from "@/lib/courses";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/courses/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const course = getCourse(slug);
  if (!course) return { title: "Course not found" };
  return {
    title: `${course.name} — Invollv Labs`,
    description: course.short,
  };
}

export default async function CourseDetailPage(
  props: PageProps<"/courses/[slug]">
) {
  const { slug } = await props.params;
  const course = getCourse(slug);
  if (!course) notFound();

  const related = COURSES.filter((c) => c.slug !== course.slug).slice(0, 3);
  const enrolling = course.status === "enrolling";

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-white/[0.06]">
        <div className="container-wide flex items-center gap-2 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <span>›</span>
          <Link href="/courses" className="hover:text-foreground">
            Courses
          </Link>
          <span>›</span>
          <span className="text-brand">{course.name}</span>
        </div>
      </div>

      {/* Hero */}
      <Section className="relative overflow-hidden bg-ink text-white" bleed>
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 bg-gradient-to-br ${course.gradient} opacity-25`}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-grid opacity-[0.07]"
        />
        <div className="container-wide py-16 md:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  className={
                    enrolling
                      ? "bg-emerald-500/20 text-emerald-200"
                      : "bg-amber-500/20 text-amber-200"
                  }
                >
                  {enrolling ? "Enrolling now" : "Coming soon"}
                </Badge>
                <Badge className="bg-white/10 text-white">{course.category}</Badge>
                <Badge className="bg-white/10 text-white">{course.level}</Badge>
              </div>

              <h1 className="mt-6 font-display text-5xl leading-[1.04] tracking-tight text-balance text-white sm:text-6xl md:text-[68px]">
                {course.name}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-lg text-white/70">
                {course.tagline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="h-12 bg-white px-6 text-base text-[#02030E] hover:bg-white/90">
                  <Link href={`/apply?course=${course.slug}`}>
                    {enrolling ? "Apply now" : "Join waitlist"}
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/20 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="#curriculum">
                    <Download className="mr-1.5 h-4 w-4" />
                    Download syllabus
                  </Link>
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: CalendarCheck, label: "Next cohort", value: course.cohort },
                  { icon: Clock, label: "Duration", value: course.duration },
                  { icon: MapPin, label: "Location", value: "Buea, in-person" },
                  { icon: Globe, label: "Languages", value: "EN / FR" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label}>
                    <div className="flex items-center gap-1.5 text-xs text-white/45">
                      <Icon className="h-3 w-3" />
                      {label}
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column visual */}
            <div className="lg:col-span-5">
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${course.gradient}`}
              >
                <div className="absolute inset-0 bg-grid opacity-[0.08]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
                <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-black/20 p-5 backdrop-blur-md">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/55">
                    What you'll build
                  </p>
                  <p className="mt-2.5 font-display text-2xl leading-tight text-white">
                    {course.outcomes[0]}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {course.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#02030E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {course.category}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Outcomes */}
      <Section className="border-t border-white/[0.06]">
        <div className="container-wide">
          <SectionHeading
            eyebrow="What you'll be able to do"
            title={
              <>
                By the end of this course, <br />
                you will be able to:
              </>
            }
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {course.outcomes.map((o) => (
              <div
                key={o}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
              >
                <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-md bg-brand/10 text-brand">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-relaxed text-foreground">{o}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Curriculum */}
      <Section id="curriculum">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Curriculum"
              title="What you'll learn — module by module."
            />
            <p className="text-sm text-muted-foreground">
              {course.modules.length} modules · 70% practice · 30% theory
            </p>
          </div>

          <div className="mt-10">
            <Accordion className="rounded-2xl border border-border bg-card divide-y divide-border">
              {course.modules.map((m, i) => (
                <AccordionItem
                  key={i}
                  value={`module-${i}`}
                  className="border-0 px-6"
                >
                  <AccordionTrigger className="py-5 hover:no-underline">
                    <div className="flex items-center gap-4 text-left">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-xs font-semibold text-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-lg text-foreground">
                        {m.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-12 text-sm text-muted-foreground">
                    <ul className="space-y-2">
                      {m.lessons.map((l) => (
                        <li key={l} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-brand" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Section>

      {/* Who it's for + prerequisites */}
      <Section className="border-t border-white/[0.06]">
        <div className="container-wide">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Who this is for"
                title="This course is built for you if…"
              />
              <ul className="mt-10 space-y-4">
                {course.forYou.map((p) => (
                  <li
                    key={p.title}
                    className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
                  >
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{p.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5">
              <div className="sticky top-24 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.06] p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  Prerequisites
                </p>
                <p className="mt-4 text-sm leading-relaxed text-foreground">
                  No prior design or tech experience needed. We start from
                  zero — what you need is curiosity and the commitment to show
                  up.
                </p>
                <div className="mt-6 border-t border-emerald-400/25 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    You'll need
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {[
                      { icon: Laptop, text: "Your own laptop" },
                      { icon: CalendarCheck, text: "Commitment to the schedule" },
                      { icon: Heart, text: "Curiosity & willingness to learn" },
                    ].map(({ icon: Icon, text }) => (
                      <li key={text} className="flex items-center gap-2.5 text-foreground">
                        <Icon className="h-4 w-4 text-emerald-300" />
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </Section>

      {/* What's included */}
      <Section>
        <div className="container-wide">
          <SectionHeading
            eyebrow="What's included"
            title="Everything you need, all-in."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {[
              "In-person classes in the Buea lab (internet provided)",
              "Hands-on projects every session",
              "1-on-1 mentor feedback on your work",
              "Research materials, trend reports, rate benchmarks",
              "Contract & invoice templates and client training",
              "LinkedIn profile optimisation session",
              "Digital + physical Invollv Labs certificate",
              "Lifetime alumni community + mentor access",
              "50% discount on future Invollv Labs courses",
              "Freelancing platform setup guidance",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <p className="text-sm text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Cameroonian context */}
      <Section className="border-t border-white/[0.06] bg-brand/[0.04]">
        <div className="container-wide">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Cameroonian context built in"
                title="Skills that work where you live."
                description="Foreign bootcamps teach you Figma. We also teach you how to price for a Douala SME, get paid by a Lagos client, and grow with the African web."
              />
            </div>
            <div className="lg:col-span-6">
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  "How to price for local vs international clients",
                  "International payments (Wise, Payoneer, crypto)",
                  "African aesthetics and cultural sensitivity",
                  "Mobile-first, low-bandwidth design principles",
                  "Local client types: SMEs, NGOs, churches, schools",
                  "Building a regional + global reputation",
                ].map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                  >
                    <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-md bg-brand/10 text-brand">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-sm text-foreground">{t}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Mentor */}
      <Section>
        <div className="container-wide">
          <SectionHeading eyebrow="Meet your mentor" title="Taught by a working pro." />
          <div className="mt-10 grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-7">
              <div className="flex items-start gap-5">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-brand to-[#8A95FF] ring-2 ring-card" />
                <div className="min-w-0">
                  <p className="font-display text-2xl text-foreground">
                    {course.mentor.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {course.mentor.title}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/80">
                    {course.mentor.bio}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {course.mentor.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand"
                      >
                        {t}
                      </span>
                    ))}
                    {course.mentor.bilingual && (
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300 ring-1 ring-emerald-500/20">
                        Bilingual EN/FR
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Experience
                </p>
                <p className="mt-2 font-display text-3xl text-brand">5+ yrs</p>
                <p className="mt-1 text-sm text-muted-foreground">In the industry</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Client base
                </p>
                <p className="mt-2 font-display text-3xl text-brand">Global</p>
                <p className="mt-1 text-sm text-muted-foreground">CM, NG, US, EU</p>
              </div>
              <div className="col-span-2 rounded-2xl border border-border bg-card p-5">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Live work brought into class
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground">
                  Real briefs from active client projects — not theoretical
                  exercises. You learn the craft in production conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Pricing */}
      <Section className="border-t border-white/[0.06]">
        <div className="container-wide">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Pricing"
                title="Invest in your future."
                description="One course. Two ways to pay. Mobile money supported. Scholarships every cohort."
              />

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="relative rounded-2xl border-2 border-brand bg-card p-6">
                  <Badge className="absolute -top-3 left-6 bg-brand text-white">
                    Recommended
                  </Badge>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    One-time
                  </p>
                  <p className="mt-3 font-display text-3xl text-foreground">
                    {course.priceOneTime}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Pay in full · 5% early-bird discount
                  </p>
                  <Button asChild className="mt-6 w-full bg-brand text-brand-foreground hover:bg-brand/90" size="lg">
                    <Link href={`/apply?course=${course.slug}`}>Apply now</Link>
                  </Button>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Monthly plan
                  </p>
                  <p className="mt-3 font-display text-3xl text-foreground">
                    {course.priceMonthly}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Spread the cost across the course duration
                  </p>
                  <Button asChild variant="outline" className="mt-6 w-full" size="lg">
                    <Link href={`/apply?course=${course.slug}`}>Apply now</Link>
                  </Button>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
                {["MTN Mobile Money", "Orange Money", "Bank transfer"].map((p) => (
                  <span
                    key={p}
                    className="rounded-full border border-border bg-card px-2.5 py-1"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <aside className="rounded-2xl border border-amber-400/25 bg-amber-500/[0.06] p-7 lg:col-span-5">
              <p className="font-display text-2xl text-foreground">Scholarships</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                15–25% of every cohort receive partial (20–50%) or full
                scholarships. Apply with a short portfolio, an essay, or a
                video answering: <em>why now?</em>
              </p>
              <ul className="mt-5 space-y-2 text-sm text-foreground">
                {[
                  "Portfolio-based applications",
                  "Need-based scholarships available",
                  "Open to every applicant",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-amber-300" />
                    {t}
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-6 w-full border-amber-400/30 bg-amber-500/[0.04] text-amber-200 hover:bg-amber-500/10 hover:text-amber-100" size="lg">
                <Link href={`/apply?course=${course.slug}&scholarship=true`}>
                  Apply for a scholarship <ArrowUpRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </aside>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="container-wide">
          <SectionHeading eyebrow="FAQ" title="Things students ask before applying." />
          <div className="mx-auto mt-10 max-w-3xl">
            <Accordion className="rounded-2xl border border-border bg-card divide-y divide-border">
              {[
                {
                  q: "Do I need a laptop to attend?",
                  a: "Yes — please bring your own laptop. Internet is provided in the lab.",
                },
                {
                  q: "Is the course in English or French?",
                  a: "Bilingual. Lectures are conducted in English with French support; materials are available in both languages.",
                },
                {
                  q: "What happens if I miss a class?",
                  a: "Every session is recorded and reviewed in the cohort group. You can also book a 1-on-1 catch-up with your mentor.",
                },
                {
                  q: "How is this different from YouTube tutorials?",
                  a: "Structure, feedback, accountability, mentorship, peer community, real projects — and a certificate that clients trust.",
                },
                {
                  q: "Can I get a job or freelance clients after this course?",
                  a: "Yes — we run dedicated portfolio + LinkedIn sessions, and connect graduates to client briefs in the alumni network.",
                },
                {
                  q: "How do I apply for a scholarship?",
                  a: "Mark 'Yes' on the application form. We'll send a short essay/portfolio prompt within 48 hours.",
                },
                {
                  q: "What is the class size?",
                  a: "Up to 30 students per cohort for high-quality mentor attention.",
                },
                {
                  q: "Do I receive a certificate when I graduate?",
                  a: "Yes — every graduate receives both a digital and physical Invollv Labs certificate.",
                },
              ].map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="border-0 px-6"
                >
                  <AccordionTrigger className="py-5 text-left font-medium hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-ink text-white" bleed>
        <div className="container-wide py-20 md:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="font-display text-5xl leading-[1.04] tracking-tight text-white sm:text-6xl">
                Ready to build?
              </h2>
              <p className="mt-5 max-w-xl text-balance text-lg text-white/65">
                Next cohort starts {course.cohort}. Spots are limited. Apply
                today and join the first wave of Invollv Labs builders.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="h-12 bg-white px-6 text-base text-[#02030E] hover:bg-white/90">
                  <Link href={`/apply?course=${course.slug}`}>
                    Apply for this course <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/20 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/contact">
                    <MessageCircle className="mr-1.5 h-4 w-4" />
                    WhatsApp us a question
                  </Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1 text-sm text-white/55 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to all courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Related courses */}
      <Section className="border-t border-border">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Related" title="You might also like." />
            <Button asChild variant="outline">
              <Link href="/courses">
                All courses <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
