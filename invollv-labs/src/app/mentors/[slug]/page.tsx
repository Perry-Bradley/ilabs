import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Clock,
  MapPin,
  Quote,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/section";
import { MENTORS, getMentor } from "@/lib/mentors";
import { COURSES, getCourse } from "@/lib/courses";
import { MentorSocials } from "@/components/mentor-socials";
import { APPLY_URL } from "@/lib/links";

export function generateStaticParams() {
  return MENTORS.map((m) => ({ slug: m.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const m = getMentor(slug);
  if (!m) return { title: "Mentor not found, Invollv Labs" };
  return {
    title: `${m.name}, ${m.role} · Invollv Labs`,
    description: m.bio,
    openGraph: {
      title: `${m.name} · Invollv Labs mentor`,
      description: m.bio,
      type: "profile",
    },
  };
}

export default async function MentorBioPage(props: Props) {
  const { slug } = await props.params;
  const mentor = getMentor(slug);
  if (!mentor) notFound();

  const taught = mentor.courses
    .map((cSlug) => getCourse(cSlug))
    .filter((c): c is NonNullable<ReturnType<typeof getCourse>> => Boolean(c));

  const others = MENTORS.filter((m) => m.slug !== mentor.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <Section className="relative overflow-hidden bg-ink text-white" bleed>
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 bg-gradient-to-br ${mentor.gradient} opacity-25`}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-grid opacity-[0.07]"
        />
        <div className="container-wide pb-16 pt-32 md:pb-24 md:pt-40">
          <Link
            href="/mentors"
            className="inline-flex items-center gap-1 text-xs text-white/55 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All mentors
          </Link>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-white/10 text-white">Mentor</Badge>
                {mentor.tags.slice(0, 3).map((t) => (
                  <Badge key={t} className="bg-white/10 text-white">
                    {t}
                  </Badge>
                ))}
              </div>
              <h1
                className="mt-6 font-display text-5xl leading-[1.04] tracking-tight text-balance text-white sm:text-6xl md:text-[68px]"
                style={{ fontWeight: 400 }}
              >
                {mentor.name}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-lg text-white/70">
                {mentor.role}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MentorSocials socials={mentor.socials} name={mentor.name} size="md" />
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-white/45">
                    <Clock className="h-3 w-3" /> Experience
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {mentor.experienceYears}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-white/45">
                    <CalendarCheck className="h-3 w-3" /> Teaching
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {taught.length} course{taught.length === 1 ? "" : "s"}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-white/45">
                    <MapPin className="h-3 w-3" /> Based in
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    Buea, Cameroon
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-white/45">
                    <ArrowUpRight className="h-3 w-3" /> Status
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    Working pro
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${mentor.gradient}`}
              >
                <div className="absolute inset-0 bg-grid opacity-[0.08]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
                <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-black/20 p-5 backdrop-blur-md">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/55">
                    Teaches at Invollv Labs
                  </p>
                  <p className="mt-2.5 font-display text-2xl leading-tight text-white">
                    {mentor.name}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {mentor.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Long-form bio */}
      <Section className="border-t border-white/[0.06]">
        <div className="container-wide">
          <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand">
                Bio
              </span>
              <h2 className="mt-5 font-display text-3xl leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
                About <span className="italic text-brand">{mentor.name}.</span>
              </h2>
            </div>
            <div className="space-y-6 text-[15px] leading-[1.75] text-white/70 sm:text-base lg:col-span-8">
              {mentor.longBio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Teaching philosophy, pull quote */}
      <Section className="relative overflow-hidden border-t border-white/[0.06]">
        <div
          aria-hidden
          className={`pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br ${mentor.gradient} opacity-[0.06] blur-[140px]`}
        />
        <div className="container-wide">
          <div className="mx-auto max-w-4xl">
            <Quote className="h-9 w-9 text-brand/40" />
            <blockquote
              className="mt-6 font-display text-3xl leading-[1.2] tracking-tight text-white sm:text-4xl md:text-5xl"
              style={{ fontWeight: 400 }}
            >
              &ldquo;{mentor.philosophy}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 border-t border-white/[0.06] pt-6">
              <div
                className={`h-9 w-9 rounded-full bg-gradient-to-br ${mentor.gradient} ring-2 ring-card`}
                aria-hidden
              />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {mentor.name}
                </p>
                <p className="text-xs text-muted-foreground">{mentor.role}</p>
              </div>
            </figcaption>
          </div>
        </div>
      </Section>

      {/* How {name} teaches, principles */}
      <Section className="border-t border-white/[0.06]">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Teaching style"
            title={
              <>
                How {mentor.name} runs a{" "}
                <span className="italic text-brand">cohort.</span>
              </>
            }
            description="The principles that shape every class, drawn from years of live client work."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-3">
            {mentor.principles.map((p, i) => (
              <li
                key={p.title}
                className="group relative bg-background p-7 transition-colors hover:bg-white/[0.02] md:p-8"
              >
                <span className="font-display text-sm tracking-wider text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-xl leading-tight tracking-tight text-white sm:text-2xl">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Currently shipping + areas of focus */}
      <Section className="border-t border-white/[0.06]">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="rounded-2xl border border-white/[0.08] bg-card p-7 lg:col-span-7">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                <Sparkles className="h-3.5 w-3.5" />
                Currently shipping
              </div>
              <p className="mt-5 text-lg leading-relaxed text-white sm:text-xl">
                {mentor.currentlyShipping}
              </p>
              <p className="mt-5 text-sm text-muted-foreground">
                Live client work flows directly into the classroom, so students
                learn against today&apos;s constraints, not last year&apos;s.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 lg:col-span-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                Areas of focus
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {mentor.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-white/85"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-white/[0.06] pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                  Office hours
                </p>
                <p className="mt-3 text-sm text-white/85">
                  Weekly fixed slots during your cohort, plus on-demand
                  WhatsApp / Discord support throughout the course.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Courses taught */}
      {taught.length > 0 && (
        <Section className="border-t border-white/[0.06]">
          <div className="container-wide">
            <SectionHeading
              eyebrow="Courses taught"
              title={
                <>
                  Work with {mentor.name} at{" "}
                  <span className="italic text-brand">Invollv Labs.</span>
                </>
              }
              description="Every cohort is built around live client work and 1-on-1 mentor feedback."
            />
            <ul className="mt-12 divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {taught.map((c, i) => {
                const enrolling = c.status === "enrolling";
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/courses/${c.slug}`}
                      className="group relative grid grid-cols-1 gap-3 py-8 transition-colors md:grid-cols-12 md:gap-8 md:py-10"
                    >
                      <span className="font-display text-sm tracking-wider text-white/40 md:col-span-1 md:text-base">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-2xl leading-tight tracking-tight text-white transition-colors duration-500 group-hover:text-brand md:col-span-5 md:text-3xl">
                        {c.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground md:col-span-4">
                        {c.short}
                      </p>
                      <div className="flex items-start justify-end pt-1 md:col-span-2">
                        <span
                          className={`inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 ${
                            enrolling
                              ? "text-emerald-400 group-hover:text-emerald-300"
                              : "text-yellow-300 group-hover:text-yellow-200"
                          }`}
                        >
                          {enrolling ? "Enrolling" : "Coming soon"}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </Section>
      )}

      {/* Other mentors */}
      <Section className="border-t border-white/[0.06]">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Meet the team" title="Other mentors." />
            <Button asChild variant="outline">
              <Link href="/mentors">
                All mentors <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {others.map((m) => (
              <Link
                key={m.slug}
                href={`/mentors/${m.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-white/15 hover:shadow-lg"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${m.gradient}`}
                >
                  <div className="absolute inset-0 bg-grid opacity-[0.08]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_55%)]" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl text-foreground transition-colors group-hover:text-brand">
                    {m.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{m.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    {m.bio}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-ink text-white" bleed>
        <div className="container-wide py-20 md:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2
                className="font-display text-5xl leading-[1.04] tracking-tight text-white sm:text-6xl"
                style={{ fontWeight: 400 }}
              >
                Want to learn from {mentor.name}?
              </h2>
              <p className="mt-5 max-w-xl text-balance text-lg text-white/65">
                {taught[0]
                  ? `Apply for the next cohort of ${taught[0].name} and learn directly from a working pro.`
                  : "Apply for the next Invollv Labs cohort and join a community of builders."}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="h-12 bg-white px-6 text-base text-[#02030E] hover:bg-white/90">
                  <a href={APPLY_URL}>
                    Apply now <ArrowRight className="ml-1.5 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/20 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/courses">
                    Browse all courses
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
