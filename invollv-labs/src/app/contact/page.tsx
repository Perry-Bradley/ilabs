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
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";
import { PageHero } from "@/components/page-hero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_WHATSAPP_URL,
} from "@/lib/links";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact, Invollv Labs",
  description: "Get in touch with the Invollv Labs team.",
};

export default function ContactPage() {
  return (
    <>
      <Hero />
      <Layout />
      <FAQ />
    </>
  );
}

function Hero() {
  return (
    <PageHero
      label="Get in touch"
      title={
        <>
          Let&apos;s <span className="italic text-brand">talk.</span>
        </>
      }
      description="Questions about a course? Press or partnerships? Whatever it is, we'd love to hear from you."
    />
  );
}

function Layout() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <ContactForm />

          <aside className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="font-display text-xl text-foreground">Direct channels</p>
              <ul className="mt-5 space-y-3">
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-yellow-500/15 text-yellow-300 ring-1 ring-yellow-500/25">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</p>
                    <a href={CONTACT_WHATSAPP_URL} className="text-sm font-medium text-foreground">{CONTACT_PHONE_DISPLAY}</a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm font-medium text-foreground">{CONTACT_EMAIL}</a>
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
              <Button asChild size="lg" className="mt-5 w-full bg-brand text-brand-foreground hover:bg-[#4B5BFF]">
                <a href={CONTACT_WHATSAPP_URL}>WhatsApp us <ArrowRight className="ml-1 h-4 w-4" /></a>
              </Button>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="font-display text-xl text-foreground">Visit the lab</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-white/80">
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

/* ───────────────────────── FAQ ───────────────────────── */
const FAQS = [
  {
    q: "When does the next cohort start?",
    a: "Cohort 01 begins July 2026 in Buea. Applications are open now and we review every one personally within 48 hours.",
  },
  {
    q: "How much does a course cost?",
    a: "Every Invollv Labs course is a flat 70,000 XAF. Same price for every programme.",
  },
  {
    q: "Do I need a laptop?",
    a: "Yes, please bring your own laptop. High-speed internet is provided in the Buea lab.",
  },
  {
    q: "What happens if I miss a class?",
    a: "Every session is recorded and posted in the cohort group. You can also book a 1-on-1 catch-up with your mentor.",
  },
  {
    q: "Will Invollv Labs help me find work?",
    a: "Yes. Every cohort includes dedicated portfolio + LinkedIn sessions, and graduates plug into the alumni network where client briefs are shared regularly.",
  },
  {
    q: "What's the class size?",
    a: "Up to 30 students per cohort. Small enough that every mentor knows every student by name.",
  },
];

function FAQ() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Frequently asked"
          title={
            <>
              Quick answers,{" "}
              <span className="italic text-brand">no fluff.</span>
            </>
          }
          description="If something's still unclear after this, send us a message above, we reply within 48 hours."
          className="max-w-3xl"
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion className="overflow-hidden rounded-2xl border border-border bg-card divide-y divide-border">
            {FAQS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-0 px-6"
              >
                <AccordionTrigger className="py-5 text-left font-sans text-base text-foreground hover:no-underline sm:text-lg">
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
  );
}
