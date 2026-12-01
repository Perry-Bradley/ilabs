import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Calendar, Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import { MENTORS, type Mentor } from "@/lib/mentors";
import { COURSES } from "@/lib/courses";
import { MentorSocials } from "@/components/mentor-socials";
import { ScrollToTop } from "@/components/scroll-to-top";

export const metadata: Metadata = {
  title: "Mentors, Invollv Labs",
  description:
    "Taught by practitioners, not professors. Meet the working pros leading every Invollv Labs cohort.",
};

export default function MentorsPage() {
  return (
    <>
      <Hero />
      <Grid />
      <Availability />
      <Become />
      <ScrollToTop />
    </>
  );
}

function Hero() {
  return (
    <PageHero
      label="Mentors"
      title={
        <>
          Taught by practitioners,
          <br />
          <span className="text-white/45">not</span>{" "}
          <span className="italic text-brand">professors.</span>
        </>
      }
      description="Every Invollv Labs mentor is actively working in their field, bringing live client work, current tools and real industry experience into every class."
    />
  );
}

function Grid() {
  return (
    <Section className="border-t border-white/[0.06] pb-24">
      <div className="container-wide">
        <div className="flex flex-col">
          {MENTORS.map((m) => (
            <MentorRow key={m.slug} m={m} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function MentorRow({ m }: { m: Mentor }) {
  // Get full course names
  const mentorCourses = m.courses
    .map((slug) => COURSES.find((c) => c.slug === slug)?.name)
    .filter(Boolean) as string[];

  return (
    <article className="group relative flex flex-col items-center justify-between gap-6 border-b border-border py-8 text-center md:flex-row md:items-center md:gap-8 md:text-left last:border-0">
      
      {/* Left Column: Avatar + Name + Job Title */}
      <div className="flex flex-1 flex-col items-center gap-6 md:flex-row md:items-center">
        <Link href={`/mentors/${m.slug}`} className="shrink-0 mt-1">
          {m.image ? (
            <div className="relative h-24 w-24 overflow-hidden rounded-full border border-white/10 md:h-20 md:w-20 transition-transform group-hover:scale-105 group-hover:border-brand/40">
              <Image src={m.image} alt={m.name} fill className="object-cover" />
            </div>
          ) : (
            <div className={`flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br ${m.gradient} border border-white/10 md:h-20 md:w-20 transition-transform group-hover:scale-105 group-hover:border-brand/40`}>
              <span className="font-display text-2xl text-white">{m.name.charAt(0)}</span>
            </div>
          )}
        </Link>
        <div className="flex flex-col items-center md:items-start">
          <Link href={`/mentors/${m.slug}`}>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground transition-colors group-hover:text-brand">
              {m.name}
            </h3>
          </Link>
          <p className="mt-1 text-base text-muted-foreground">{m.jobTitle}</p>
        </div>
      </div>

      {/* Middle Column: Courses Taught */}
      <div className="flex-1 md:px-4">
        <div className="flex flex-wrap justify-center gap-2 md:justify-start">
          {mentorCourses.map((course) => (
            <span
              key={course}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[13px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {course}
            </span>
          ))}
        </div>
      </div>

      {/* Right Column: Socials */}
      <div className="flex shrink-0 justify-center md:justify-end">
        <MentorSocials socials={m.socials} name={m.name} theme="light" />
      </div>

    </article>
  );
}

function Availability() {
  const items = [
    { icon: Calendar, title: "Scheduled office hours", body: "Fixed weekly time slots during your course. Bring real work, get real feedback." },
    { icon: MessageCircle, title: "On-demand support", body: "WhatsApp / Discord support throughout your course. Replies in hours, not days." },
    { icon: Heart, title: "Lifetime guidance", body: "After graduation, your mentor stays accessible for career and business questions. Forever." },
  ];
  return (
    <Section>
      <div className="container-wide">
        <SectionHeading
          eyebrow="Availability"
          title="Access to mentors, during and after."
          description="A mentor relationship doesn't end at graduation. Here's what 'lifetime mentorship' actually means at Invollv Labs."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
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

function Become() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 md:p-12">
          <SectionEyebrow>Become a mentor</SectionEyebrow>
          <h2 className="mt-5 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
            Want to teach the next generation of African builders?
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            We're always looking for working digital professionals who care about
            education. Share your knowledge, earn additional income, and give back
            to the African ecosystem.
          </p>
          <div className="mt-7">
            <Button asChild size="lg" className="h-12 bg-brand px-6 text-base text-brand-foreground hover:bg-[#4B5BFF]">
              <Link href="/contact?topic=mentor">
                Express interest <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
