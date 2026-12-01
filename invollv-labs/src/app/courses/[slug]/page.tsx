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
  Wallet,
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
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/section";
import { CourseCard } from "@/components/course-card";
import { COURSES, getCourse } from "@/lib/courses";
import { APPLY_URL, CONTACT_WHATSAPP_URL } from "@/lib/links";
import { CourseVisual } from "@/components/course-visual";
import { DownloadOutlineButton } from "./download-outline-button";
import { MENTORS } from "@/lib/mentors";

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
    title: `${course.name}, Invollv Labs`,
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

  /* Apply URL with course pre-selected */
  const applyHref = `${APPLY_URL}?course=${course.slug}`;

  return (
    <>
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
        <div className="container-wide pb-16 pt-32 md:pb-24 md:pt-40">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h1 className="mt-12 font-display text-5xl leading-[1.04] tracking-tight text-balance text-white sm:text-6xl md:text-[68px]">
                {course.name}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-lg text-white/70">
                {course.tagline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="h-12 bg-white px-6 text-base text-[#02030E] hover:bg-white/90">
                  <Link href={applyHref}>
                    {enrolling ? "Apply now" : "Join waitlist"}
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <DownloadOutlineButton course={course} />
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: CalendarCheck, label: "Next cohort", value: course.cohort },
                  { icon: Clock, label: "Duration", value: course.duration },
                  { icon: MapPin, label: "Location", value: "Buea, in-person" },
                  { icon: Wallet, label: "Tuition", value: course.price },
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
                className={`relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-[#02030E]`}
              >
                <CourseVisual
                  course={course}
                  variant="hero"
                  className="absolute inset-0 h-full w-full"
                />

                <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-black/40 p-5 backdrop-blur-md">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/55">
                    What you&apos;ll build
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
              title="What you'll learn, module by module."
            />
            <p className="text-sm text-muted-foreground">
              {course.modules.length} modules · 70% practice · 30% theory
            </p>
          </div>

          <ul className="mt-14 divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {course.modules.map((m, i) => (
              <li
                key={i}
                className="group relative grid grid-cols-1 gap-3 py-10 transition-colors md:grid-cols-12 md:gap-8 md:py-14"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-[-1rem] inset-y-0 -z-10 bg-[radial-gradient(ellipse_60%_120%_at_50%_50%,rgba(0,21,255,0.06),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="font-display text-sm tracking-wider text-white/40 md:col-span-1 md:text-base">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-3xl leading-[1.05] tracking-tight text-white transition-colors duration-500 group-hover:text-brand sm:text-4xl md:col-span-5 md:text-5xl">
                  {m.title}
                </h3>
                <div className="md:col-span-5">
                  <ul className="space-y-2">
                    {m.lessons.map((l) => (
                      <li key={l} className="flex items-start gap-2 text-sm text-muted-foreground md:text-base">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="hidden md:col-span-1 md:block">
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/40">
                    Week {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </li>
            ))}
          </ul>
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
              <div className="sticky top-24 rounded-2xl border border-yellow-400/25 bg-yellow-500/[0.06] p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-yellow-300">
                  Prerequisites
                </p>
                <p className="mt-4 text-sm leading-relaxed text-foreground">
                  No prior design or tech experience needed. We start from
                  zero, what you need is curiosity and the commitment to show
                  up.
                </p>
                <div className="mt-6 border-t border-yellow-400/25 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-yellow-300">
                    You&apos;ll need
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {[
                      { icon: Laptop, text: "Your own laptop" },
                      { icon: CalendarCheck, text: "Commitment to the schedule" },
                      { icon: Heart, text: "Curiosity & willingness to learn" },
                    ].map(({ icon: Icon, text }) => (
                      <li key={text} className="flex items-center gap-2.5 text-foreground">
                        <Icon className="h-4 w-4 text-yellow-300" />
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

      {/* Mentors */}
      <CourseMentors instructorNames={course.instructors} />

      {/* FAQ */}
      <Section>
        <div className="container-wide">
          <SectionHeading eyebrow="FAQ" title="Things students ask before applying." />
          <div className="mx-auto mt-10 max-w-3xl">
            <Accordion className="rounded-2xl border border-border bg-card divide-y divide-border">
              {[
                {
                  q: "Do I need a laptop to attend?",
                  a: "Yes, please bring your own laptop. Internet is provided in the lab.",
                },
                {
                  q: "What happens if I miss a class?",
                  a: "Every session is recorded and reviewed in the cohort group. You can also book a 1-on-1 catch-up with your mentor.",
                },
                {
                  q: "How is this different from YouTube tutorials?",
                  a: "Structure, feedback, accountability, mentorship, peer community, real projects, and a certificate that clients trust.",
                },
                {
                  q: "Can I get a job or freelance clients after this course?",
                  a: "Yes, we run dedicated portfolio + LinkedIn sessions, and connect graduates to client briefs in the alumni network.",
                },
                {
                  q: "What is the class size?",
                  a: "Up to 30 students per cohort for high-quality mentor attention.",
                },
                {
                  q: "Do I receive a certificate when I graduate?",
                  a: "Yes, every graduate receives both a digital and physical Invollv Labs certificate.",
                },
              ].map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="border-0 px-6"
                >
                  <AccordionTrigger className="py-5 text-left font-sans text-base font-medium text-foreground hover:no-underline sm:text-lg">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Section>

      {/* Bottom CTA */}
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
                  <Link href={applyHref}>
                    Apply for this course <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/20 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white"
                >
                  <a
                    href={`${CONTACT_WHATSAPP_URL}?text=${encodeURIComponent(
                      `Hi Invollv Labs, I have a question about the ${course.name} course.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-1.5 h-4 w-4" />
                    WhatsApp us a question
                  </a>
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

                {/* Pricing */}
                <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
                  <div className="border-b border-white/10 bg-white/[0.025] px-5 py-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                      Tuition
                    </p>
                  </div>
                  <div className="px-5 py-6">
                    <p className="font-display text-[2.5rem] leading-none tracking-tight text-white">
                      70,000{" "}
                      <span className="text-base font-normal text-white/50">XAF</span>
                    </p>
                    <p className="mt-2 text-sm text-white/60">
                      Flat tuition for the full course
                    </p>
                  </div>
                  <div className="border-t border-white/10 bg-white/[0.025] px-5 py-3.5">
                    <div className="flex items-start gap-2">
                      <MessageCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#25D366]" />
                      <p className="text-xs leading-relaxed text-white/50">
                        <span className="font-medium text-white/80">Referral programme -</span>{" "}
                        5,000 XAF off for referred students &nbsp;&middot;&nbsp; 5,000 XAF cash reward for referrers
                      </p>
                    </div>
                  </div>
                </div>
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

/* ─────────────────────────── COURSE MENTORS ─────────────────────────── */

function CourseMentors({ instructorNames }: { instructorNames: string[] }) {
  const mentors = instructorNames
    .map((name) => MENTORS.find((m) => m.name.toLowerCase() === name.toLowerCase()))
    .filter(Boolean) as (typeof MENTORS)[number][];

  if (mentors.length === 0) return null;

  const isSingle = mentors.length === 1;

  return (
    <Section>
      <div className="container-wide">
        <SectionHeading
          eyebrow={isSingle ? "Meet your mentor" : "Meet your mentors"}
          title={isSingle ? "Taught by a working pro." : "Taught by working pros."}
        />

        <div className="-mx-4 sm:mx-0">
          <div
            className={[
              "px-4 sm:px-0",
              "flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory",
              "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
              isSingle
                ? "sm:grid sm:grid-cols-1 sm:max-w-xl sm:overflow-visible sm:pb-0"
                : "sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0",
              !isSingle && "lg:grid-cols-3",
            ]
              .filter(Boolean)
              .join(" ")}
          >
          {mentors.map((m) => (
            <div
              key={m.slug}
              className="snap-center snap-always shrink-0 w-[calc(100vw-2rem)] sm:w-auto flex flex-col rounded-2xl border border-border bg-card overflow-hidden"
            >
              <div
                className={`h-28 w-full bg-gradient-to-br ${m.gradient} relative shrink-0`}
              >
                <div className="absolute inset-0 bg-grid opacity-[0.08]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.22),transparent_60%)]" />
                <div className="absolute bottom-0 left-5 translate-y-1/2 h-14 w-14 rounded-full border-2 border-card bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm grid place-items-center">
                  <span className="font-display text-lg text-white select-none">
                    {m.name.charAt(0)}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 pt-10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/mentors/${m.slug}`}
                      className="font-display text-xl text-foreground hover:text-brand transition-colors"
                    >
                      {m.name}
                    </Link>
                    <p className="text-xs text-muted-foreground mt-0.5">{m.role}</p>
                  </div>
                  <span className="shrink-0 text-xs text-brand font-semibold bg-brand/10 rounded-full px-2.5 py-1">
                    {m.experienceYears}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-white/75 flex-1">
                  {m.bio}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {m.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-border">
                  <Link
                    href={`/mentors/${m.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                  >
                    Read full bio <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>

        {!isSingle && (
          <p className="mt-3 text-xs text-muted-foreground sm:hidden">
            Swipe left to see all {mentors.length} mentors
          </p>
        )}
      </div>
    </Section>
  );
}
