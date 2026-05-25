import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Resources — Invollv Labs",
  description: "Free tools and templates for digital professionals — no course required.",
};

const RESOURCES = [
  { icon: Calculator, title: "Freelance Rate Calculator", desc: "Calculate XAF / USD / EUR rates with local context.", gated: false, bg: "bg-brand/15 text-brand ring-1 ring-brand/25" },
  { icon: FileCheck, title: "Client Contract Template", desc: "Bilingual contract template (EN + FR), African-context.", gated: false, bg: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25" },
  { icon: FileText, title: "Invoice Template", desc: "Clean, branded invoice template for freelancers.", gated: false, bg: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/25" },
  { icon: ClipboardCheck, title: "Design Brief Template", desc: "The exact brief we use with clients in the lab.", gated: false, bg: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/25" },
  { icon: BookOpen, title: "State of Design in Cameroon", desc: "Our quarterly report on the African design industry.", gated: true, bg: "bg-brand/15 text-brand ring-1 ring-brand/25" },
  { icon: Palette, title: "Figma Beginner Starter Kit", desc: "A taste of the Figma course — components, tokens, layouts.", gated: false, bg: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25" },
  { icon: ScrollText, title: "Portfolio Checklist", desc: "Is your portfolio ready to attract clients?", gated: true, bg: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/25" },
  { icon: Globe, title: "Freelancing Platforms Guide", desc: "Upwork, Fiverr, Contra and local options compared.", gated: true, bg: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/25" },
];

export default function ResourcesPage() {
  return (
    <>
      <Hero />
      <Grid />
    </>
  );
}

function Hero() {
  return (
    <Section className="relative overflow-hidden" bleed>
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />
      <div className="container-wide pt-20 pb-12 md:pt-28 md:pb-16 text-center">
        <SectionEyebrow className="mx-auto">Free</SectionEyebrow>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
          Free tools & templates <br />
          for <span className="gradient-text italic">digital professionals.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Everything you need to start your digital career — no course required.
        </p>
      </div>
    </Section>
  );
}

function Grid() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RESOURCES.map(({ icon: Icon, title, desc, gated, bg }) => (
            <article key={title} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-foreground/15">
              <div className={`grid h-12 w-12 place-items-center rounded-xl ${bg}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg text-foreground">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <Badge className={`mt-5 w-fit ${gated ? "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/25" : "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25"}`}>
                {gated ? "Email required" : "Free download"}
              </Badge>
              <Button size="sm" className={`mt-5 w-full ${gated ? "bg-foreground text-background hover:bg-foreground/85" : ""}`} variant={gated ? "default" : "outline"}>
                {gated ? "Get free" : "Download"} <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
