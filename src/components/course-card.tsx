import Link from "next/link";
import type * as React from "react";
import {
  ArrowRight,
  Clock,
  Signal,
  Globe,
  Wand2,
  Palette,
  FileCode2,
  Search,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Course } from "@/lib/courses";

function FigmaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path d="M8 24a4 4 0 0 0 4-4v-4H8a4 4 0 0 0 0 8Z" fill="currentColor" opacity="0.9" />
      <path d="M4 12a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4Z" fill="currentColor" opacity="0.7" />
      <path d="M4 4a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4Z" fill="currentColor" opacity="0.85" />
      <path d="M12 0h4a4 4 0 0 1 0 8h-4V0Z" fill="currentColor" />
      <circle cx="16" cy="12" r="4" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

type IconComponent =
  | LucideIcon
  | ((props: { className?: string }) => React.ReactElement);

const COURSE_ICONS: Record<string, IconComponent> = {
  "figma-for-product-design": FigmaMark,
  "webflow-masterclass": Globe,
  "framer-masterclass": Wand2,
  "brand-strategy": Palette,
  "wordpress-masterclass": FileCode2,
  "seo-masterclass": Search,
  flutterflow: Smartphone,
};

type CourseCardProps = {
  course: Course;
  className?: string;
};

export function CourseCard({ course, className }: CourseCardProps) {
  const enrolling = course.status === "enrolling";
  const Icon = COURSE_ICONS[course.slug] ?? Wand2;

  return (
    <Link
      href={`/courses/${course.slug}`}
      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-card transition-all duration-500 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_30px_60px_-25px_rgba(0,21,255,0.45)]",
        className
      )}
    >
      <div className="relative h-40 w-full overflow-hidden bg-[#06081E] ring-1 ring-inset ring-white/[0.04]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,21,255,0.18),transparent_60%)] transition-opacity duration-500 group-hover:opacity-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(0,21,255,0.32),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute inset-0 bg-grid opacity-[0.06]" />
        <div className="absolute left-5 top-5 flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur",
              enrolling
                ? "bg-white text-[#02030E]"
                : "bg-black/55 text-white ring-1 ring-white/15"
            )}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                enrolling ? "bg-emerald-500" : "bg-amber-300"
              )}
            />
            {enrolling ? "Enrolling now" : "Coming soon"}
          </span>
        </div>
        <div className="absolute right-5 top-5">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/80 ring-1 ring-white/10 backdrop-blur-sm">
            {course.category}
          </span>
        </div>
        <div className="absolute bottom-5 left-5 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/85">
            <Icon className="h-5 w-5" />
          </span>
          <p className="font-display text-2xl leading-tight text-white/90">
            {course.name.split(" ")[0]}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl leading-tight tracking-tight text-foreground">
          {course.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {course.short}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {course.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-foreground/70"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {course.duration}
            </span>
            <span className="inline-flex items-center gap-1">
              <Signal className="h-3 w-3" /> {course.level}
            </span>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1 text-sm font-semibold transition-transform group-hover:translate-x-0.5",
              enrolling ? "text-brand" : "text-muted-foreground"
            )}
          >
            {enrolling ? "View course" : "Join waitlist"}
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
