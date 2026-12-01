import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Calendar, Check, Gift, MessageCircle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Community, Invollv Labs",
  description: "You don't just learn here. You belong here.",
};

export default function CommunityPage() {
  return (
    <>
      <Hero />
      <DuringCourse />
      <Alumni />
      <Free />
      <Events />
    </>
  );
}

function Hero() {
  return (
    <PageHero
      label="Community"
      title={
        <>
          You don&apos;t just learn here.
          <br />
          <span className="text-white/45">You</span>{" "}
          <span className="italic text-brand">belong</span>{" "}
          <span className="text-white/45">here.</span>
        </>
      }
      description="The community is not a bonus feature, it's one of the most valuable things Invollv Labs offers. A network of people building the same future you are."
    >
      <Link
        href="#free"
        className="group inline-flex items-center gap-1 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm font-medium text-[#02030E] transition-colors hover:bg-white/90"
      >
        Join the free community
        <span className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#02030E] text-white transition-transform duration-300 group-hover:rotate-45">
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>
    </PageHero>
  );
}

function DuringCourse() {
  const items = [
    { icon: Users, title: "Peer accountability partners", body: "Paired at enrolment with a study buddy. The accountability changes everything." },
    { icon: MessageCircle, title: "Cohort WhatsApp + Discord", body: "Active throughout the course. Wins, blockers, questions, memes, everything." },
    { icon: Gift, title: "Collaborative projects", body: "Build alongside peers. Pair-design. Pair-build. Learn together, ship together." },
  ];
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <SectionHeading
          eyebrow="During your course"
          title="From day one, you're not alone."
          description="Three pillars that make every Invollv Labs cohort feel like a real team."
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

function Alumni() {
  const perks = [
    "Private alumni Discord/WhatsApp",
    "Job & freelance opportunity sharing",
    "Collaboration on real client projects",
    "Monthly meetups & networking",
    "Annual demo day with founders & investors",
    "50% discount on any future Invollv Labs course",
    "First look at new programmes",
  ];
  return (
    <Section>
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Alumni"
              title="A network you join, for life."
              description="Graduation isn't the end. It's the moment you join the broader Invollv Labs alumni network."
            />
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-3 sm:grid-cols-2">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span className="text-sm text-foreground">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Free() {
  return (
    <Section id="free" className="border-t border-white/[0.06] bg-brand/[0.04]">
      <div className="container-wide">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionEyebrow>Free, no commitment</SectionEyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              Join the free community, <br />
              <span className="italic text-brand">no application needed.</span>
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              The open Invollv Labs community is the easiest way to get a feel for what
              we're about. Free resources, workshops, and conversations.
            </p>
            <ul className="mt-7 space-y-2.5 text-sm text-foreground">
              {[
                "Weekly digital skills tips and resources",
                "Free resource drops, templates, guides, tools",
                "Event announcements and free workshop invites",
                "Ask questions before committing to a course",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <ArrowRight className="h-3.5 w-3.5 text-brand" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <form className="rounded-3xl border border-border bg-card p-7 md:p-8">
              <p className="font-display text-2xl text-foreground">Get the invite</p>
              <p className="mt-2 text-sm text-muted-foreground">
                We'll send you the WhatsApp / Discord invite within minutes.
              </p>
              <div className="mt-6 space-y-3">
                <Input placeholder="Your name" />
                <Input type="email" placeholder="you@example.com" />
              </div>
              <Button size="lg" className="mt-5 h-12 w-full bg-brand text-brand-foreground hover:bg-[#4B5BFF]">
                Join for free <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Unsubscribe any time.
              </p>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Events() {
  const events = [
    { month: "JAN", day: "15", title: "Free 3-day Figma intro workshop", loc: "Buea Lab · In-person", color: "bg-brand/15 text-brand ring-1 ring-brand/30" },
    { month: "FEB", day: "03", title: "Cohort 01 demo day", loc: "Buea Lab · Public", color: "bg-yellow-500/15 text-yellow-300 ring-1 ring-yellow-500/25" },
    { month: "MAR", day: "22", title: "African Designers Mixer", loc: "Online · Free", color: "bg-red-500/15 text-red-300 ring-1 ring-red-500/25" },
  ];
  return (
    <Section>
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Events" title="What's coming up." />
          <Button asChild variant="outline">
            <Link href="/community">See all events <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {events.map((e) => (
            <article key={e.title} className="rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-white/15">
              <div className="flex items-start gap-4">
                <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl ${e.color}`}>
                  <div className="text-center">
                    <p className="text-[10px] font-semibold">{e.month}</p>
                    <p className="font-display text-xl">{e.day}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-lg leading-tight text-foreground">{e.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{e.loc}</p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="text-xs text-muted-foreground">Free to attend</span>
                <Link href="/contact" className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  Register <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
