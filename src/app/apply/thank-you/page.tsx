import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionEyebrow } from "@/components/section";

export const metadata: Metadata = {
  title: "Application received — Invollv Labs",
  description: "Thanks for applying to Invollv Labs. We'll be in touch within 48 hours.",
};

export default function ThankYouPage() {
  return (
    <Section className="relative overflow-hidden min-h-[70vh] flex items-center" bleed>
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand/15 blur-[140px]" />

      <div className="container-wide py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-grid h-16 w-16 place-items-center rounded-full border-2 border-emerald-400/40 bg-emerald-500/15">
            <Check className="h-7 w-7 text-emerald-300" />
          </div>
          <SectionEyebrow className="mx-auto mt-7">Application received</SectionEyebrow>
          <h1 className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-balance text-foreground sm:text-5xl md:text-6xl">
            We've got it. <br />
            <span className="gradient-text italic">We'll be in touch.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-muted-foreground">
            Thank you for applying to Invollv Labs. We review every application
            personally and will respond to you within 48 hours.
          </p>

          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.06] p-6 text-left">
            <p className="font-display text-lg text-foreground">What happens next</p>
            <ol className="mt-5 space-y-3 text-sm">
              {[
                "We review your application (within 48h)",
                "You receive an acceptance email with payment link",
                "Welcome pack + class schedule sent",
              ].map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-[10px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="text-foreground/85">{s}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="h-12 bg-brand px-6 text-base text-brand-foreground hover:bg-brand/90">
              <Link href="/community">
                Join the free community <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
              <Link href="/courses">Browse more courses</Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
