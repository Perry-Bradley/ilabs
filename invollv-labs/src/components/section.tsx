"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  as?: "section" | "div";
  bleed?: boolean;
};

export function Section({
  children,
  className,
  as: Tag = "section",
  bleed = false,
  ...props
}: SectionProps) {
  return (
    <Tag
      className={cn(
        "relative",
        bleed ? "" : "py-24 md:py-32",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function SectionEyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        // `flex w-fit` (block-level, content-sized) so mx-auto can center it
        // and parents using `items-center` will center it too. `inline-flex`
        // would have been ignored by mx-auto.
        "flex w-fit max-w-fit items-center gap-2 rounded-full border border-brand/30 bg-brand/[0.06] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-brand backdrop-blur-sm",
        className
      )}
    >
      <span className="h-1 w-1 rounded-full bg-brand" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
      }}
      className={cn(
        "flex flex-col gap-4",
        align === "center"
          ? "mx-auto max-w-2xl items-center text-center"
          : "items-start",
        className
      )}
    >
      {eyebrow ? (
        <motion.div
          variants={revealItemVariants}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
        </motion.div>
      ) : null}
      <motion.h2
        variants={revealItemVariants}
        transition={{ duration: 0.85, ease: EASE }}
        className="text-balance font-display leading-[1] tracking-[-0.015em] text-foreground"
        style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          variants={revealItemVariants}
          transition={{ duration: 0.75, ease: EASE }}
          className={cn(
            "text-pretty text-base text-muted-foreground sm:text-lg",
            align === "center" ? "max-w-xl" : "max-w-2xl"
          )}
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

const revealItemVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};
