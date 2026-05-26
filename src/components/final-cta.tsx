import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/magnetic";

/**
 * Shared bottom-of-page call-to-action.
 * Used on the home page and on inner pages (about, etc.) for consistency.
 */
export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-background py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-[0.4] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[360px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0015FF]/[0.08] blur-[160px]"
      />

      <div className="container-wide">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
              <span className="h-px w-8 bg-white/40" />
              Cohort 01 · Now enrolling
            </div>
            <h2
              className="mt-7 font-display tracking-[-0.02em] text-white"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                lineHeight: "0.95",
              }}
            >
              You know the path.
              <br />
              <span className="italic text-brand">Take the first step.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
            <Magnetic strength={0.4}>
              <Link
                href="/apply"
                className="group inline-flex items-center gap-1 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm font-medium text-[#02030E] transition-colors hover:bg-white/90"
              >
                Apply now
                <span className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#02030E] text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </Magnetic>
            <a
              href="mailto:hello@invollv.com"
              className="text-xs text-white/55 transition-colors hover:text-white"
            >
              or email hello@invollv.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
