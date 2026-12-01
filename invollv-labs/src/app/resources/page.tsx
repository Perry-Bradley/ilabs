import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardCheck,
  FileCheck,
  FileText,
  Globe,
  Palette,
  ScrollText,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Resources, Invollv Labs",
  description: "Free tools and templates for digital professionals, no course required.",
};

const RESOURCES = [
  { icon: Calculator, title: "Freelance Rate Calculator", desc: "Calculate XAF / USD / EUR rates with local context.", gated: false, bg: "bg-brand/15 text-brand ring-1 ring-brand/25" },
  { icon: FileCheck, title: "Client Contract Template", desc: "Plug-and-play contract template tuned for African client work.", gated: false, bg: "bg-yellow-500/15 text-yellow-300 ring-1 ring-yellow-500/25" },
  { icon: FileText, title: "Invoice Template", desc: "Clean, branded invoice template for freelancers.", gated: false, bg: "bg-red-500/15 text-red-300 ring-1 ring-red-500/25" },
  { icon: ClipboardCheck, title: "Design Brief Template", desc: "The exact brief we use with clients in the lab.", gated: false, bg: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/25" },
  { icon: BookOpen, title: "State of Design in Cameroon", desc: "Our quarterly report on the African design industry.", gated: true, bg: "bg-brand/15 text-brand ring-1 ring-brand/25" },
  { icon: Palette, title: "Figma Beginner Starter Kit", desc: "A taste of the Figma course, components, tokens, layouts.", gated: false, bg: "bg-yellow-500/15 text-yellow-300 ring-1 ring-yellow-500/25" },
  { icon: ScrollText, title: "Portfolio Checklist", desc: "Is your portfolio ready to attract clients?", gated: true, bg: "bg-red-500/15 text-red-300 ring-1 ring-red-500/25" },
  { icon: Globe, title: "Freelancing Platforms Guide", desc: "Upwork, Fiverr, Contra and local options compared.", gated: true, bg: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/25" },
];

export default function ResourcesPage() {
  // Resources page temporarily disabled — route returns 404.
  notFound();

  // eslint-disable-next-line no-unreachable
  return (
    <>
      <Hero />
      <Grid />
    </>
  );
}

function Hero() {
  return (
    <PageHero
      label="Free · No login required"
      title={
        <>
          Tools & templates
          <br />
          <span className="text-white/45">for</span>{" "}
          <span className="italic text-brand">digital professionals.</span>
        </>
      }
      description="Everything you need to start your digital career, no course required."
    />
  );
}

function Grid() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RESOURCES.map(({ icon: Icon, title, desc, gated, bg }) => (
            <article key={title} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-white/15">
              <div className={`grid h-12 w-12 place-items-center rounded-xl ${bg}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg text-foreground">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <Badge className={`mt-5 w-fit ${gated ? "bg-red-500/15 text-red-300 ring-1 ring-red-500/25" : "bg-yellow-500/15 text-yellow-300 ring-1 ring-yellow-500/25"}`}>
                {gated ? "Email required" : "Free download"}
              </Badge>
              <Button size="sm" className={`mt-5 w-full ${gated ? "bg-foreground text-background hover:bg-white/85" : ""}`} variant={gated ? "default" : "outline"}>
                {gated ? "Get free" : "Download"} <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
