import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin, MessageCircle } from "lucide-react";

function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" />
    </svg>
  );
}
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";

export const metadata: Metadata = {
  title: "Contact — Invollv Labs",
  description: "Get in touch with the Invollv Labs team.",
};

export default function ContactPage() {
  return (
    <>
      <Hero />
      <Layout />
    </>
  );
}

function Hero() {
  return (
    <Section className="relative overflow-hidden" bleed>
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />
      <div className="container-wide pt-20 pb-12 md:pt-28 md:pb-16 text-center">
        <SectionEyebrow className="mx-auto">Get in touch</SectionEyebrow>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
          Let's <span className="gradient-text italic">talk.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
          Questions about a course? Press, partnerships, or scholarships?
          Whatever it is, we'd love to hear from you.
        </p>
      </div>
    </Section>
  );
}

function Layout() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <form className="rounded-3xl border border-border bg-card p-7 md:p-10 lg:col-span-7">
            <h2 className="font-display text-3xl text-foreground">Send a message</h2>
            <p className="mt-2 text-sm text-muted-foreground">We respond within 48 business hours.</p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="cname" className="text-xs uppercase tracking-wider text-muted-foreground">Full name</Label>
                <Input id="cname" name="cname" placeholder="Your name" className="mt-2" />
              </div>
              <div>
                <Label htmlFor="cemail" className="text-xs uppercase tracking-wider text-muted-foreground">Email</Label>
                <Input id="cemail" name="cemail" type="email" placeholder="you@example.com" className="mt-2" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="ctopic" className="text-xs uppercase tracking-wider text-muted-foreground">Topic</Label>
                <Select name="ctopic">
                  <SelectTrigger id="ctopic" className="mt-2">
                    <SelectValue placeholder="Choose a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {["General enquiry", "Course question", "Partnership", "Press", "Become a mentor", "Other"].map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="cmsg" className="text-xs uppercase tracking-wider text-muted-foreground">Message</Label>
                <Textarea id="cmsg" name="cmsg" placeholder="Tell us a bit about what you need..." rows={6} className="mt-2" />
              </div>
            </div>

            <Button type="submit" size="lg" className="mt-8 h-12 w-full bg-brand text-base text-brand-foreground hover:bg-brand/90">
              Send message <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </form>

          <aside className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="font-display text-xl text-foreground">Direct channels</p>
              <ul className="mt-5 space-y-3">
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</p>
                    <a href="https://wa.me/237600000000" className="text-sm font-medium text-foreground">+237 6XX XXX XXX</a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                    <a href="mailto:hello@invollv.com" className="text-sm font-medium text-foreground">hello@invollv.com</a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/25">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Instagram</p>
                    <a href="https://instagram.com" className="text-sm font-medium text-foreground">@invollvlabs</a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-brand/20 bg-brand/[0.04] p-6">
              <p className="font-display text-xl text-foreground">Prefer a quick chat?</p>
              <p className="mt-2 text-sm text-muted-foreground">Our WhatsApp is the fastest way to get a real answer in real time.</p>
              <Button asChild size="lg" className="mt-5 w-full bg-brand text-brand-foreground hover:bg-brand/90">
                <a href="https://wa.me/237600000000">WhatsApp us <ArrowRight className="ml-1 h-4 w-4" /></a>
              </Button>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="font-display text-xl text-foreground">Visit the lab</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-foreground/80">
                <MapPin className="h-4 w-4 text-brand" /> Molyko, Buea, Cameroon
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Mon–Fri · 9am–6pm WAT
              </p>
            </div>
          </aside>
        </div>
      </div>
    </Section>
  );
}
