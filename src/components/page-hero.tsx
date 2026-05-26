import type { ReactNode } from "react";

type PageHeroProps = {
  /** Small uppercase label, shown next to a hairline */
  label: string;
  /** Headline — usually JSX containing the brand-blue italic accent span */
  title: ReactNode;
  /** Optional supporting paragraph (max-w-xl) */
  description?: ReactNode;
  /** Optional CTA / extras shown below the description */
  children?: ReactNode;
};

/**
 * Shared page hero used across inner pages (about, courses, mentors, etc).
 * Bottom-aligned within a min-h-[80svh] section so the headline always sits
 * near the page fold regardless of headline length.
 */
export function PageHero({
  label,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[60svh] flex-col justify-end overflow-hidden bg-background pt-32 pb-16 md:min-h-[68svh] md:pt-36 md:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-[0.5] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#0015FF]/[0.10] blur-[180px]"
      />

      <div className="container-wide">
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
          <span className="h-px w-8 bg-white/40" />
          {label}
        </div>
        <h1
          className="mt-8 max-w-5xl font-display tracking-[-0.02em] text-white"
          style={{ fontSize: "clamp(2.75rem, 7vw, 6rem)", lineHeight: "0.95" }}
        >
          {title}
        </h1>
        {description ? (
          <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}
