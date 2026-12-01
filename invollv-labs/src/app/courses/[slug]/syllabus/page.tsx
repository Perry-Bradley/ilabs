import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import {
  CalendarCheck,
  Check,
  Clock,
  Globe,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import { getCourse, COURSES } from "@/lib/courses";
import { Logo } from "@/components/logo";
import { PrintButton } from "./print-button";
import { AutoPrint } from "./auto-print";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/courses/[slug]/syllabus">
): Promise<Metadata> {
  const { slug } = await props.params;
  const course = getCourse(slug);
  if (!course) return { title: "Syllabus, Invollv Labs" };
  return {
    title: `${course.name}, Syllabus · Invollv Labs`,
    description: `Full curriculum and course outline for ${course.name} at Invollv Labs.`,
  };
}

const BRAND = "#0015FF";
const BRAND_SOFT = "rgba(0, 21, 255, 0.08)";
const YELLOW_SOFT = "rgba(12, 255, 132, 0.18)";
const INK = "#02030E";
const GREY_BORDER = "#E5E7EB";
const GREY_BODY = "#475569";
const GREY_MUTED = "#94A3B8";

export default async function SyllabusPage(
  props: PageProps<"/courses/[slug]/syllabus">
) {
  const { slug } = await props.params;
  const course = getCourse(slug);
  if (!course) notFound();

  const year = new Date().getFullYear();
  const totalLessons = course.modules.reduce(
    (acc, m) => acc + m.lessons.length,
    0
  );

  return (
    <>
      {/* Print-only styles. Scoped via the <style> tag because we want them
          on this page only, not globally. */}
      <style>{`
        @media print {
          html, body { background: #ffffff !important; color: ${INK} !important; }
          header[role="banner"], footer[role="contentinfo"], nav { display: none !important; }
          .print\\:hidden { display: none !important; }
          .syllabus-card { break-inside: avoid; }
          a { color: inherit !important; text-decoration: none !important; }
        }
        @page { size: A4; margin: 16mm 18mm 20mm; }
      `}</style>

      {/* Auto-print orchestrator. Only activates when the URL has ?print=1. */}
      <Suspense fallback={null}>
        <AutoPrint />
      </Suspense>

      <div
        className="min-h-screen bg-white text-[color:var(--ink)] antialiased"
        style={{ ["--ink" as never]: INK }}
      >
        {/* ─── Sticky action bar (hidden on print) ─── */}
        <div className="print:hidden sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-[820px] items-center justify-between gap-3 px-6 py-3">
            <a
              href={`/courses/${course.slug}`}
              className="text-sm font-medium hover:underline"
              style={{ color: BRAND }}
            >
              ← Back to course
            </a>
            <PrintButton />
          </div>
        </div>

        {/* ─── Document ─── */}
        <div className="mx-auto max-w-[820px] px-6 pb-24 pt-12 print:pt-0">
          {/* ── Header / brand row ── */}
          <header
            className="syllabus-card border-b-[3px] pb-9"
            style={{ borderColor: BRAND }}
          >
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="flex items-center gap-3">
                {/* Real black logo on the white surface so it reads clearly. */}
                <Logo variant="black" size={34} />
              </div>
              <div className="text-right">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.22em]"
                  style={{ color: BRAND }}
                >
                  Course Syllabus
                </p>
                <p className="mt-1 text-[10px] text-gray-400">
                  Buea, Cameroon · {year}
                </p>
              </div>
            </div>

            {/* Category pill + title */}
            <div className="mt-10">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em]"
                style={{ background: BRAND_SOFT, color: BRAND }}
              >
                <Sparkles className="h-3 w-3" />
                {course.category} · {course.level}
              </span>
              <h1
                className="mt-4 font-display text-5xl leading-[1.05] tracking-tight text-[color:var(--ink)]"
                style={{ fontWeight: 400 }}
              >
                {course.name}
              </h1>
              <p className="mt-3 max-w-2xl text-lg italic" style={{ color: GREY_BODY }}>
                {course.tagline}
              </p>
            </div>

            {/* Meta grid */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  icon: CalendarCheck,
                  label: "Cohort",
                  value: course.cohort,
                },
                { icon: Clock, label: "Duration", value: course.duration },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Buea, in-person",
                },
                { icon: Globe, label: "Language", value: "EN / FR" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-xl border bg-white px-3.5 py-3"
                  style={{ borderColor: GREY_BORDER }}
                >
                  <div
                    className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: GREY_MUTED }}
                  >
                    <Icon className="h-3 w-3" style={{ color: BRAND }} />
                    {label}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold" style={{ color: INK }}>
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </header>

          {/* ── Course description ── */}
          <section className="syllabus-card mt-10">
            <h2
              className="text-[10px] font-bold uppercase tracking-[0.22em]"
              style={{ color: BRAND }}
            >
              About the course
            </h2>
            <p
              className="mt-3 text-[15px] leading-[1.7]"
              style={{ color: GREY_BODY }}
            >
              {course.description}
            </p>
          </section>

          {/* ── Tools ── */}
          <section className="syllabus-card mt-10">
            <h2
              className="text-[10px] font-bold uppercase tracking-[0.22em]"
              style={{ color: BRAND }}
            >
              Tools & Software
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {course.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border px-3 py-1.5 text-xs font-medium"
                  style={{
                    borderColor: GREY_BORDER,
                    background: "#FAFAFB",
                    color: INK,
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>

          {/* ── Learning outcomes ── */}
          <section className="syllabus-card mt-10">
            <h2
              className="text-[10px] font-bold uppercase tracking-[0.22em]"
              style={{ color: BRAND }}
            >
              Learning Outcomes
            </h2>
            <p
              className="mt-1 text-[11px]"
              style={{ color: GREY_MUTED }}
            >
              By the end of this course, graduates will be able to:
            </p>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {course.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded"
                    style={{ background: BRAND_SOFT, color: BRAND }}
                  >
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  <span
                    className="text-[13px] leading-relaxed"
                    style={{ color: GREY_BODY }}
                  >
                    {o}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* ── Curriculum / modules ── */}
          <section className="mt-12">
            <div className="flex items-baseline justify-between">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.22em]"
                style={{ color: BRAND }}
              >
                Curriculum
              </h2>
              <p className="inline-flex items-center gap-2 text-[11px] font-medium" style={{ color: GREY_MUTED }}>
                <Layers className="h-3 w-3" />
                {course.modules.length} modules · {totalLessons} lessons
              </p>
            </div>

            <div className="mt-5 space-y-3">
              {course.modules.map((mod, i) => (
                <div
                  key={i}
                  className="syllabus-card overflow-hidden rounded-xl border"
                  style={{ borderColor: GREY_BORDER }}
                >
                  {/* Module header */}
                  <div
                    className="flex items-center gap-3 px-5 py-3"
                    style={{ background: "#F8FAFC" }}
                  >
                    <span
                      className="grid h-7 w-7 place-items-center rounded-md font-mono text-[11px] font-bold"
                      style={{ background: BRAND, color: "#fff" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className="text-sm font-bold tracking-tight"
                      style={{ color: INK }}
                    >
                      {mod.title}
                    </h3>
                  </div>
                  {/* Lessons */}
                  <ul className="divide-y" style={{ borderColor: GREY_BORDER }}>
                    {mod.lessons.map((lesson) => (
                      <li
                        key={lesson}
                        className="flex items-start gap-2.5 px-5 py-2.5"
                        style={{ borderColor: GREY_BORDER }}
                      >
                        <span
                          className="mt-[7px] h-1 w-1 shrink-0 rounded-full"
                          style={{ background: BRAND }}
                        />
                        <span
                          className="text-[13px] leading-relaxed"
                          style={{ color: GREY_BODY }}
                        >
                          {lesson}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ── What's included ── */}
          <section className="syllabus-card mt-12">
            <h2
              className="text-[10px] font-bold uppercase tracking-[0.22em]"
              style={{ color: BRAND }}
            >
              What's Included
            </h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "In-person classes in the Buea lab (internet provided)",
                "Hands-on projects every session",
                "1-on-1 mentor feedback on your work",
                "Research materials, trend reports, rate benchmarks",
                "Contract & invoice templates and client training",
                "LinkedIn profile optimisation session",
                "Digital + physical Invollv Labs certificate",
                "Lifetime alumni community + mentor access",
                "50% discount on future Invollv Labs courses",
                "Freelancing platform setup guidance",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded"
                    style={{ background: BRAND_SOFT, color: BRAND }}
                  >
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  <span
                    className="text-[13px] leading-relaxed"
                    style={{ color: GREY_BODY }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* ── Tuition callout (yellow brand accent) ── */}
          <section
            className="syllabus-card mt-12 rounded-2xl border-2 p-6"
            style={{
              borderColor: BRAND,
              background:
                "linear-gradient(135deg, rgba(0,21,255,0.04) 0%, rgba(12,255,132,0.06) 100%)",
            }}
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em]"
                  style={{ background: YELLOW_SOFT, color: "#8a6d0b" }}
                >
                  <Sparkles className="h-3 w-3" />
                  Flat tuition
                </span>
                <p
                  className="mt-3 font-display text-5xl leading-none tracking-tight"
                  style={{ color: BRAND, fontWeight: 400 }}
                >
                  {course.price}
                </p>
                <p
                  className="mt-2 text-xs"
                  style={{ color: GREY_MUTED }}
                >
                  Same price for every Invollv Labs programme.
                  All materials, mentorship and certification included.
                </p>
              </div>
              <div className="print:hidden">
                <a
                  href={`/courses/${course.slug}`}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5"
                  style={{ background: BRAND }}
                >
                  Apply now →
                </a>
              </div>
            </div>
          </section>

          {/* ── Footer ── */}
          <footer className="mt-12 border-t pt-6 text-center" style={{ borderColor: GREY_BORDER }}>
            <p className="text-[10px]" style={{ color: GREY_MUTED }}>
              © {year} Invollv Labs · Molyko, Buea, Cameroon · labs.invollv.com · labs@invollv.com
            </p>
            <p className="mt-1 text-[10px]" style={{ color: GREY_MUTED }}>
              This syllabus is indicative. Module order and content may be adjusted to serve cohort needs.
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}
