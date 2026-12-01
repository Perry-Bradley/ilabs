"use client";

import { useState, useEffect, Suspense } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  RefreshCw,
  Users,
} from "lucide-react";
import { COURSES } from "@/lib/courses";
import { cn } from "@/lib/utils";


const WHATSAPP_COMMUNITY_URL =
  "https://chat.whatsapp.com/H1xx8FomBARLGLy0MJdSm3?s=cl&p=a&ilr=1&amv=1";

/* Only show enrolling courses in the dropdown */
const ENROLLING = COURSES.filter((c) => c.status === "enrolling");

/* ── form shape ── */
type Fields = {
  name: string;
  email: string;
  phone: string;
  course: string;
  referralCode: string;
  notes: string;
};

const EMPTY: Fields = {
  name: "",
  email: "",
  phone: "",
  course: "",
  referralCode: "",
  notes: "",
};

type Step = "form" | "success";

/* ════════════════════════════════════════════════════════════════════
   PAGE ROOT  — wrapped in Suspense because useSearchParams requires it
════════════════════════════════════════════════════════════════════ */
export default function ApplyPage() {
  return (
    <Suspense fallback={null}>
      <ApplyPageInner />
    </Suspense>
  );
}

function ApplyPageInner() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("course") ?? "";

  /* Resolve slug → display name so ?course=ui-ux → "UI/UX Design" */
  const preselectedName = (() => {
    const match = ENROLLING.find(
      (c) => c.slug === preselected || c.name === preselected
    );
    return match?.name ?? "";
  })();

  const [fields, setFields] = useState<Fields>({
    ...EMPTY,
    course: preselectedName,
  });
  const [step, setStep] = useState<Step>("form");
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [submitting, setSubmitting] = useState(false);

  /* If the URL param arrives after hydration, sync it once */
  useEffect(() => {
    if (preselectedName) {
      setFields((f) => ({ ...f, course: preselectedName }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselectedName]);

  const set =
    (k: keyof Fields) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setFields((f) => ({ ...f, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
    };

  function validate(): boolean {
    const e: Partial<Fields> = {};
    if (!fields.name.trim()) e.name = "Full name is required.";
    if (!fields.email.trim()) {
      e.email = "Email address is required.";
    } else if (!/\S+@\S+\.\S+/.test(fields.email)) {
      e.email = "Please enter a valid email.";
    }
    if (!fields.phone.trim()) e.phone = "Phone number is required.";
    if (!fields.course) e.course = "Please select a course.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "a00014cf-3c5f-47d5-b302-c37e5c0aeb65",
          subject: `New Application — ${fields.course}`,
          from_name: fields.name,
          name: fields.name,
          email: fields.email,
          phone: fields.phone,
          course: fields.course,
          referral_code: fields.referralCode || "—",
          notes: fields.notes || "—",
        }),
      });
    } catch {
      /* silently continue — always show success */
    }

    setSubmitting(false);
    setStep("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="relative min-h-screen bg-background">
      {/* Ambient background */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed -top-60 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#0015FF]/[0.06] blur-[200px]"
      />

      <div className="container-tight pt-40 pb-28 md:pb-36">
        {step === "form" ? (
          <FormView
            fields={fields}
            errors={errors}
            submitting={submitting}
            set={set}
            onSubmit={handleSubmit}
          />
        ) : (
          <SuccessView name={fields.name} course={fields.course} />
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   FORM VIEW
════════════════════════════════════════════════════════════════════ */
function FormView({
  fields,
  errors,
  submitting,
  set,
  onSubmit,
}: {
  fields: Fields;
  errors: Partial<Fields>;
  submitting: boolean;
  set: (
    k: keyof Fields
  ) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  return (
    <div className="mx-auto max-w-2xl">
      {/* Back */}
      <Link
        href="/courses"
        className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Browse courses
      </Link>

      {/* Heading */}
      <div className="mb-10">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/[0.06] px-3 py-1.5 text-xs font-medium text-yellow-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-yellow-400" />
          </span>
          Now enrolling · Cohort 01
        </div>
        <h1 className="font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-[3.5rem]">
          Apply to{" "}
          <span className="italic text-brand">Invollv Labs.</span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          Fill in the details below. We review every application personally and
          will be in touch within 48 hours.
        </p>
      </div>

      {/* Quick-info pills */}
      <div className="mb-10 flex flex-wrap gap-2.5">
        {[
          { icon: Clock, text: "2× per week · 3 hrs per session" },
          { icon: MapPin, text: "Venue communicated on enrolment" },
          { icon: Users, text: "Cohort 01 - limited seats" },
        ].map(({ icon: Icon, text }) => (
          <div
            key={text}
            className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 text-xs text-muted-foreground"
          >
            <Icon className="h-3.5 w-3.5 text-brand" strokeWidth={2} />
            {text}
          </div>
        ))}
      </div>

      {/* Tuition & payment */}
      <div className="mb-10">
        <PricingCard />
      </div>

      {/* Card */}
      <div className="rounded-2xl border border-white/[0.08] bg-card p-6 shadow-[0_24px_80px_-30px_rgba(0,0,0,0.7)] sm:p-8">
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          {/* Full name */}
          <FieldWrap label="Full name" required error={errors.name}>
            <input
              type="text"
              placeholder="e.g. Aroha Ngata"
              autoComplete="name"
              value={fields.name}
              onChange={set("name")}
              className={inputCls(!!errors.name)}
            />
          </FieldWrap>

          {/* Email */}
          <FieldWrap label="Email address" required error={errors.email}>
            <input
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={fields.email}
              onChange={set("email")}
              className={inputCls(!!errors.email)}
            />
          </FieldWrap>

          {/* Phone */}
          <FieldWrap
            label="Phone number"
            required
            error={errors.phone}
            
          >
            <input
              type="tel"
              placeholder="+237 6XX XXX XXX"
              autoComplete="tel"
              value={fields.phone}
              onChange={set("phone")}
              className={inputCls(!!errors.phone)}
            />
          </FieldWrap>

          {/* Course dropdown */}
          <FieldWrap
            label="Course of interest"
            required
            error={errors.course}
          >
            <div className="relative">
              <select
                value={fields.course}
                onChange={set("course")}
                className={cn(
                  inputCls(!!errors.course),
                  "appearance-none cursor-pointer pr-10",
                  !fields.course && "text-muted-foreground/60"
                )}
              >
                <option value="" disabled>
                  Select a course…
                </option>
                {ENROLLING.map((c) => (
                  <option key={c.slug} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </FieldWrap>

          {/* Referral code — optional */}
          <FieldWrap
            label="Referral code"
            hint="Unlock your 5,000 XAF discount."
          >
            <input
              type="text"
              placeholder="e.g. ILABS-JOHN"
              value={fields.referralCode}
              onChange={set("referralCode")}
              className={inputCls(false)}
            />
          </FieldWrap>

          {/* Notes — optional */}
          <FieldWrap
            label="Notes"
            
          >
            <textarea
              rows={4}
              placeholder="Optional share anything that helps us support you better."
              value={fields.notes}
              onChange={set("notes")}
              className={cn(inputCls(false), "resize-none leading-relaxed")}
            />
          </FieldWrap>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 text-sm font-semibold text-white shadow-brand transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Submitting…
              </>
            ) : (
              "Submit application →"
            )}
          </button>

          <p className="text-center text-xs text-muted-foreground">
            By applying you agree to be contacted by an Invollv Labs team
            member via email or WhatsApp within 48 hours.
          </p>
        </form>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   SUCCESS VIEW
════════════════════════════════════════════════════════════════════ */
function SuccessView({ name, course }: { name: string; course: string }) {
  const firstName = name.split(" ")[0];
  return (
    <div className="mx-auto max-w-lg text-center">
      {/* Tick circle */}
      <div className="mx-auto mb-8 grid h-20 w-20 place-items-center rounded-full border border-brand/30 bg-brand/[0.08] shadow-[0_0_60px_-10px_rgba(0,21,255,0.45)]">
        <Check className="h-9 w-9 text-brand" strokeWidth={2.5} />
      </div>

      <h1 className="font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
        You&rsquo;re on the list,{" "}
        <span className="italic text-brand">{firstName}.</span>
      </h1>

      <p className="mt-5 text-base leading-relaxed text-muted-foreground">
        Your application for {" "}
        <span className="font-medium text-foreground">{course}</span>,  has been
        received. We&rsquo;ll be in touch within{" "}
        <span className="font-medium text-foreground">48 hours</span> via
        email or WhatsApp.
      </p>

     
      {/* ── WhatsApp community CTA ── */}
      <div className="mt-10">
        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
          Join our WhatsApp community to meet your future classmates, get
          early updates, and stay in the loop.
        </p>

        <a
          href={WHATSAPP_COMMUNITY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex w-full items-center justify-center gap-3 rounded-xl border border-[#25D366]/30 bg-[#25D366]/[0.08] px-6 py-4 text-sm font-semibold text-[#25D366] transition-all duration-300 hover:bg-[#25D366]/[0.16] hover:border-[#25D366]/50 hover:shadow-[0_12px_40px_-16px_rgba(37,211,102,0.50)] sm:w-auto sm:px-10"
        >
          {/* Official WhatsApp SVG mark */}
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 flex-shrink-0 fill-current"
            aria-hidden
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Join our WhatsApp community
        </a>
      </div>

      {/* Navigation */}
      <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse other courses
        </Link>
        <span className="hidden text-white/20 sm:block">·</span>
        <Link
          href="/"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   PRICING CARD
════════════════════════════════════════════════════════════════════ */
function PricingCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.07]">
      {/* Header */}
      <div className="border-b border-white/[0.07] bg-white/[0.025] px-5 py-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Tuition
        </p>
      </div>

      {/* Flat price */}
      <div className="px-5 py-6">
        <p className="font-display text-[2.5rem] leading-none tracking-tight text-foreground">
          70,000{" "}
          <span className="text-base font-normal text-muted-foreground">
            XAF
          </span>
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Flat tuition for the full course
        </p>
      </div>

      {/* Payment details */}
      <div className="border-t border-white/[0.07] px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          How payment works
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-brand" />
            Pay by MTN Mobile Money or Orange Money
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-brand" />
            We send payment instructions once your application is reviewed
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-brand" />
            Your seat is confirmed once payment is received
          </li>
        </ul>
      </div>

      {/* Referral footer */}
      <div className="border-t border-white/[0.07] bg-white/[0.025] px-5 py-3.5">
        <div className="flex items-start gap-2">
          <MessageCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#25D366]" />
          <p className="text-xs leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">
              Referral programme
            </span>{" "}
            5,000 XAF off for referred students&nbsp;·&nbsp;5,000 XAF cash
            reward for non-iLabs referrers
          </p>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   FIELD WRAPPER
════════════════════════════════════════════════════════════════════ */
function FieldWrap({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex min-h-[20px] items-baseline justify-between gap-2">
        <label className="text-sm font-medium text-foreground/85">
          {label}
          {required && (
            <span className="ml-1 text-brand/50" aria-hidden>
              *
            </span>
          )}
        </label>
        {error ? (
          <span className="shrink-0 text-right text-[11px] text-red-400">
            {error}
          </span>
        ) : hint ? (
          <span className="text-right text-[11px] text-muted-foreground">
            {hint}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   INPUT CLASS HELPER
════════════════════════════════════════════════════════════════════ */
function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-foreground",
    "placeholder:text-muted-foreground/55 transition-all duration-200",
    "focus:outline-none focus:ring-2",
    "hover:border-white/20",
    hasError
      ? "border-red-500/55 focus:ring-red-500/35"
      : "border-white/[0.09] focus:ring-brand/40 focus:border-brand/45"
  );
}
