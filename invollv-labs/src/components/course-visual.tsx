import { cn } from "@/lib/utils";
import type { Course } from "@/lib/courses";
import { CourseMotif } from "@/components/course-motifs";

/**
 * Course visual.
 *
 * Replaces the stock photo with a designed, course-specific SVG
 * illustration on the course's signature gradient. The motif is unique
 * per course (`src/components/course-motifs.tsx`) and tells the visitor
 * what the course is about at a glance.
 *
 * Two variants:
 *   - `card`  the thumbnail used on course cards
 *   - `hero`  the taller right-rail visual on the course detail page
 */
type Variant = "card" | "hero";

export function CourseVisual({
  course,
  variant = "card",
  className,
}: {
  course: Course;
  variant?: Variant;
  className?: string;
}) {
  const motifPadding = variant === "hero" ? "p-10" : "p-6";

  return (
    <div className={cn("relative overflow-hidden bg-[#02030E]", className)}>
      {/* Course-signature gradient backdrop */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-95",
          course.gradient
        )}
      />

      {/* Subtle ink darkening at the bottom so any caption sitting under
          the visual stays legible. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#02030E]/55 via-transparent to-transparent"
      />

      {/* Soft highlight from the top-left */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.18),transparent_55%)]"
      />

      {/* Hairline grid texture */}
      <div aria-hidden className="absolute inset-0 bg-grid opacity-[0.08]" />

      {/* The motif itself, scaled to fill the visual */}
      <div className={cn("absolute inset-0 flex items-center justify-center", motifPadding)}>
        <CourseMotif slug={course.slug} className="h-full w-full max-h-full max-w-full" />
      </div>
    </div>
  );
}
