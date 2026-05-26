"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export type TimelineStep = {
  n: string;
  title: string;
  body: string;
  detail: string;
};

export function Timeline({ steps }: { steps: TimelineStep[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 30%"],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.3,
  });
  const scaleY = useTransform(fill, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative">
      {/* MOBILE: simple vertical list */}
      <ol className="relative mx-auto max-w-md space-y-12 md:hidden">
        {/* Spine track */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-2 left-[14px] top-2 w-px bg-white/[0.06]"
        />
        {/* Spine fill — scaleY bound to scroll */}
        <motion.div
          aria-hidden
          style={{ scaleY, transformOrigin: "top" }}
          className="pointer-events-none absolute bottom-2 left-[14px] top-2 w-px bg-gradient-to-b from-brand via-brand to-brand/0"
        />

        {steps.map((s) => (
          <li key={s.n} className="relative grid grid-cols-[32px_1fr] gap-x-5">
            <span
              aria-hidden
              className="relative z-10 mt-2 grid h-[30px] w-[30px] place-items-center"
            >
              <span className="absolute inset-0 rounded-full border border-white/15 bg-background" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-white/40">
                Step {s.n}
              </span>
              <h3 className="mt-3 font-display text-4xl leading-[1] tracking-[-0.02em] text-white">
                {s.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65">
                {s.body}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/45">
                {s.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* DESKTOP: zig-zag with central spine */}
      <div className="relative mx-auto hidden max-w-5xl md:block">
        {/* Spine track */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-12 left-1/2 top-12 w-px -translate-x-1/2 bg-white/[0.06]"
        />
        {/* Spine fill */}
        <motion.div
          aria-hidden
          style={{ scaleY, transformOrigin: "top" }}
          className="pointer-events-none absolute bottom-12 left-1/2 top-12 w-px -translate-x-1/2 bg-gradient-to-b from-brand via-brand to-brand/0"
        />

        <div className="grid grid-cols-2 gap-x-20">
          {/* LEFT COLUMN — Steps 01, 03 */}
          <ol className="space-y-40 pr-12 text-right">
            {steps.filter((_, i) => i % 2 === 0).map((s) => (
              <li key={s.n} className="relative">
                <span
                  aria-hidden
                  className="absolute right-[-2.625rem] top-2 z-10 grid h-9 w-9 place-items-center"
                >
                  <span className="absolute inset-0 rounded-full border border-white/15 bg-background" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
                </span>

                <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-white/40">
                  Step {s.n}
                </span>
                <h3
                  className="mt-4 font-display leading-[0.95] tracking-[-0.02em] text-white"
                  style={{ fontSize: "clamp(2.75rem, 4.5vw, 4.5rem)" }}
                >
                  {s.title}
                </h3>
                <p className="ml-auto mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">
                  {s.body}
                </p>
                <p className="ml-auto mt-3 max-w-sm text-sm leading-relaxed text-white/45">
                  {s.detail}
                </p>
              </li>
            ))}
          </ol>

          {/* RIGHT COLUMN — Steps 02, 04, offset down */}
          <ol className="space-y-40 pl-12 pt-48 text-left">
            {steps.filter((_, i) => i % 2 === 1).map((s) => (
              <li key={s.n} className="relative">
                <span
                  aria-hidden
                  className="absolute left-[-2.625rem] top-2 z-10 grid h-9 w-9 place-items-center"
                >
                  <span className="absolute inset-0 rounded-full border border-white/15 bg-background" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
                </span>

                <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-white/40">
                  Step {s.n}
                </span>
                <h3
                  className="mt-4 font-display leading-[0.95] tracking-[-0.02em] text-white"
                  style={{ fontSize: "clamp(2.75rem, 4.5vw, 4.5rem)" }}
                >
                  {s.title}
                </h3>
                <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">
                  {s.body}
                </p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/45">
                  {s.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
