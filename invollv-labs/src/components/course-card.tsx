import Link from "next/link";
import type * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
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
import { CourseVisual } from "@/components/course-visual";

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
  "ui-ux": FigmaMark,
  "wordpress": FileCode2,
  "graphic-design": Palette,
  "video-editing": Wand2,
  "ai-fluency": Globe,
  "brand-identity-and-strategy": Palette,
  "mobile-dev-with-ai": Smartphone,
  "seo-masterclass": Search,
};

type CourseCardProps = {
  course: Course;
  className?: string;
};

export function CourseCard({ course, className }: CourseCardProps) {
  const enrolling = course.status === "enrolling";
  const Icon = COURSE_ICONS[course.slug] ?? Wand2;

  const cardClassName = cn(
    "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-card transition-all duration-500",
    enrolling
      ? "hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_30px_70px_-30px_rgba(0,21,255,0.35)]"
      : "cursor-default opacity-55 saturate-[0.8]",
    className
  );

  const body = (
    <>
      {/* Thumbnail, designed motif on the course's signature gradient */}
      <div className="relative h-44 w-full overflow-hidden bg-[#0A1140] ring-1 ring-inset ring-white/[0.05]">
        <CourseVisual
          course={course}
          variant="card"
          className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
        />

        {/* Status pill */}
        <div className="absolute left-5 top-5">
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
                enrolling ? "bg-emerald-500" : "bg-yellow-400"
              )}
            />
            {enrolling ? "Enrolling now" : "Coming soon"}
          </span>
        </div>

        {/* Category (Desktop only) */}
        <div className="absolute right-5 top-5 hidden md:block">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/85 ring-1 ring-white/10 backdrop-blur-sm">
            {course.category}
          </span>
        </div>

        {/* See Details (Mobile only) — plain text, same tone as the index numbers */}
        <div className="absolute right-5 top-5 md:hidden">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium tracking-wide text-white/40">
            See details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Icon + first-word title */}
        <div className="absolute bottom-5 left-5 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/15 bg-white/10 text-white shadow-sm backdrop-blur transition-all duration-500 group-hover:bg-brand group-hover:border-brand group-hover:text-white">
            <Icon className="h-5 w-5" />
          </span>
          <p className="font-display text-2xl leading-tight tracking-tight text-white">
            {course.name.split(" ")[0]}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl leading-tight tracking-tight text-foreground">
          {course.name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
          {course.short}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {course.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-white/70"
            >
              {tool}
            </span>
          ))}
        </div>

        {/* Bottom row */}
        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3 w-3" /> {course.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Signal className="h-3 w-3" /> {course.level}
            </span>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-semibold transition-transform duration-500",
              enrolling
                ? "text-brand group-hover:translate-x-1"
                : "text-muted-foreground"
            )}
          >
            {enrolling ? (
              <>
                View course
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            ) : (
              "Coming soon"
            )}
          </span>
        </div>
      </div>
    </>
  );

  if (!enrolling) {
    return (
      <div className={cardClassName} aria-disabled="true">
        {body}
      </div>
    );
  }

  return (
    <Link
      href={`/courses/${course.slug}`}
      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      className={cardClassName}
    >
      {body}
    </Link>
  );
}
