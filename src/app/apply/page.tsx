import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Section, SectionEyebrow, SectionHeading } from "@/components/section";
import { COURSES } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Apply — Invollv Labs",
  description:
    "Your first step starts here. Apply to the next Invollv Labs cohort in under 5 minutes.",
};

export default function ApplyPage() {
  return (
    <>
      <Hero />
      <Form />
    </>
  );
}

function Hero() {
  return (
    <Section className="relative overflow-hidden" bleed>
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial opacity-50" />
      <div className="container-wide pt-20 pb-12 md:pt-28 md:pb-16 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground px-4 py-1.5 text-xs font-semibold text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Next cohort · January 2026 · 12 spots remaining
        </div>
        <h1 className="mx-auto mt-7 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-6xl md:text-7xl">
          Your first step <span className="gradient-text italic">starts here.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          This short application takes 5 minutes. We review every one
          personally and respond within 48 hours.
        </p>
      </div>
    </Section>
  );
}

function Form() {
  return (
    <Section className="border-t border-white/[0.06]">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* FORM */}
          <form className="rounded-3xl border border-border bg-card p-7 md:p-10 lg:col-span-8">
            <SectionEyebrow>Application</SectionEyebrow>
            <h2 className="mt-4 font-display text-3xl tracking-tight text-foreground">
              Tell us about yourself.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              All fields are required unless noted.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <Field label="Full name" htmlFor="name">
                <Input id="name" name="name" placeholder="e.g. Sandrine Mbida" required />
              </Field>
              <Field label="Email" htmlFor="email">
                <Input id="email" type="email" name="email" placeholder="you@example.com" required />
              </Field>
              <Field label="WhatsApp / phone" htmlFor="phone">
                <Input id="phone" name="phone" placeholder="+237 ..." required />
              </Field>
              <Field label="City" htmlFor="city">
                <Select name="city">
                  <SelectTrigger id="city">
                    <SelectValue placeholder="Select your city" />
                  </SelectTrigger>
                  <SelectContent>
                    {["Buea", "Douala", "Yaoundé", "Limbé", "Bamenda", "Other"].map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Which course?" htmlFor="course">
                <Select name="course">
                  <SelectTrigger id="course">
                    <SelectValue placeholder="Select a course" />
                  </SelectTrigger>
                  <SelectContent>
                    {COURSES.map((c) => (
                      <SelectItem key={c.slug} value={c.slug}>
                        {c.name}
                      </SelectItem>
                    ))}
                    <SelectItem value="unsure">Not sure yet</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Your current situation" htmlFor="situation">
                <Select name="situation">
                  <SelectTrigger id="situation">
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent>
                    {["University student", "Recent graduate", "Employed", "Freelancer", "Entrepreneur", "Other"].map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="mt-6">
              <Field label="What do you want to achieve?" htmlFor="goal">
                <Textarea
                  id="goal"
                  name="goal"
                  rows={5}
                  placeholder="A few sentences. The clearer you can be, the better we can support you."
                />
              </Field>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Field label="Do you have your own laptop?" htmlFor="laptop">
                <Radio name="laptop" options={["Yes", "No"]} />
              </Field>
              <Field label="How did you hear about Labs?" htmlFor="source">
                <Select name="source">
                  <SelectTrigger id="source">
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent>
                    {["Friend / referral", "Instagram", "TikTok", "LinkedIn", "Google search", "Event / workshop", "Other"].map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Apply for scholarship?" htmlFor="scholarship">
                <Radio name="scholarship" options={["Yes", "No"]} />
              </Field>
              <Field label="Payment preference" htmlFor="payment">
                <Radio name="payment" options={["One-time payment", "Monthly instalments"]} />
              </Field>
            </div>

            <Button
              type="submit"
              size="lg"
              className="mt-10 h-12 w-full bg-brand text-base text-brand-foreground hover:bg-brand/90 shadow-brand"
            >
              Send my application
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              We respond within 48 hours · No commitment required
            </p>
          </form>

          {/* SIDEBAR */}
          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-brand/20 bg-brand/[0.04] p-6">
              <p className="font-display text-xl text-foreground">
                What happens next
              </p>
              <ol className="mt-5 space-y-4">
                {[
                  "We review your application personally (within 48h)",
                  "If we're a fit, you'll get an acceptance email with payment link",
                  "Receive your welcome pack and class schedule",
                ].map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-[10px] font-semibold text-white">
                      {i + 1}
                    </span>
                    <p className="text-sm text-foreground">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-amber-400/25 bg-amber-500/[0.06] p-6">
              <p className="font-display text-xl text-foreground">Scholarships</p>
              <p className="mt-2 text-sm text-foreground/80">
                15–25% of every cohort receive partial or full scholarships.
                Mark <em>Yes</em> on the form to be invited.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {["Portfolio applications", "Need-based aid available"].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-foreground/80">
                    <Check className="h-3.5 w-3.5 text-amber-300" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="font-display text-xl text-foreground">Need to talk?</p>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center gap-3 text-foreground">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  WhatsApp +237 6XX XXX XXX
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand/15 text-brand ring-1 ring-brand/25">
                    <Mail className="h-4 w-4" />
                  </span>
                  hello@invollv.com
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/25">
                    <Phone className="h-4 w-4" />
                  </span>
                  Mon–Fri · 9am–6pm WAT
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/25">
                    <MapPin className="h-4 w-4" />
                  </span>
                  Buea, Cameroon
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={htmlFor} className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Radio({ name, options }: { name: string; options: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt, i) => (
        <label
          key={opt}
          className="group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground transition-colors has-[:checked]:border-brand has-[:checked]:bg-brand/5 has-[:checked]:text-brand"
        >
          <input
            type="radio"
            name={name}
            value={opt}
            defaultChecked={i === 0}
            className="sr-only"
          />
          <span className="grid h-4 w-4 place-items-center rounded-full border border-border group-has-[:checked]:border-brand">
            <span className="h-2 w-2 rounded-full bg-brand opacity-0 group-has-[:checked]:opacity-100" />
          </span>
          {opt}
        </label>
      ))}
    </div>
  );
}

export const dynamic = "force-static";
