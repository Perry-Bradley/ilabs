"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { WEB3FORMS_ACCESS_KEY } from "@/lib/links";

type Status = "idle" | "loading" | "success" | "error";

const SUBJECTS = [
  "Course enquiry",
  "Partnership",
  "Press / media",
  "General question",
  "Other",
];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    // Basic client-side validation
    const newErrors: Record<string, string> = {};
    if (!data.get("name")) newErrors.name = "Name is required.";
    if (!data.get("email")) newErrors.email = "Email is required.";
    if (!data.get("message")) newErrors.message = "Message is required.";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    data.append("access_key", WEB3FORMS_ACCESS_KEY);
    data.append("from_name", "Invollv Labs Contact Form");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      setStatus(json.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-green-500/20 bg-green-500/[0.05] p-10 text-center lg:col-span-7">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-green-500/15 text-green-400">
          <CheckCircle className="h-7 w-7" />
        </span>
        <div>
          <p className="font-display text-xl text-foreground">Message sent!</p>
          <p className="mt-1 text-sm text-muted-foreground">
            We&apos;ll get back to you within 48&nbsp;hours.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-2"
          onClick={() => setStatus("idle")}
        >
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-border bg-card p-6 lg:col-span-7"
    >
      <p className="font-display text-xl text-foreground">Send a message</p>

      {/* Honeypot */}
      <input type="checkbox" name="botcheck" className="hidden" />

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div className="space-y-1.5">
          <Label htmlFor="cf-name">Full name</Label>
          <Input
            id="cf-name"
            name="name"
            placeholder="Perry Bradley"
            autoComplete="name"
            aria-invalid={!!errors.name}
          />
          {errors.name && (
            <p className="text-xs text-destructive">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <Label htmlFor="cf-email">Email</Label>
          <Input
            id="cf-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div className="space-y-1.5">
        <Label htmlFor="cf-subject">Subject</Label>
        <select
          id="cf-subject"
          name="subject"
          defaultValue={SUBJECTS[0]}
          className="h-11 w-full rounded-lg border border-input bg-white/[0.03] px-3.5 py-2 text-sm text-foreground outline-none transition-colors focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/30"
        >
          {SUBJECTS.map((s) => (
            <option key={s} value={s} className="bg-[#0d0d0d]">
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <Label htmlFor="cf-message">Message</Label>
        <Textarea
          id="cf-message"
          name="message"
          placeholder="Tell us what's on your mind…"
          rows={5}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="text-xs text-destructive">{errors.message}</p>
        )}
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          Something went wrong. Please try again or WhatsApp us directly.
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === "loading"}
        className="w-full bg-brand text-brand-foreground hover:bg-[#4B5BFF]"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
