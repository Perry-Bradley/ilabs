"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import type { Course } from "@/lib/courses";

/**
 * Direct course-outline PDF download.
 *
 * No page navigation, no new tab. Click → jsPDF is dynamically imported
 * (so it stays out of the main bundle), a branded PDF is generated in
 * memory containing ONLY the curriculum (modules + lessons), and the
 * browser starts the download immediately.
 *
 * Generated layout (A4 portrait, 18mm margins):
 *   - Header band on page 1: black logo + "Course Outline" eyebrow
 *   - Course title in serif, tagline in italic
 *   - Meta strip: duration · level · module count · lesson count
 *   - Curriculum: every module as a brand-blue numbered badge with title
 *     and a bulleted lesson list
 *   - Brand-blue footer rule with "Invollv Labs · Buea, Cameroon" on
 *     every page, plus a page counter
 */
export function DownloadOutlineButton({ course }: { course: Course }) {
  const [busy, setBusy] = useState(false);

  const onClick = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await generateOutlinePdf(course);
    } catch (err) {
      console.error("Could not generate the course outline PDF", err);
      window.alert(
        "Sorry, we could not generate the PDF in this browser. Please try Chrome, Firefox or Edge."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className="inline-flex h-12 items-center gap-1.5 rounded-md border border-white/20 bg-transparent px-6 text-base font-medium text-white transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-70"
    >
      {busy ? (
        <Loader2 className="mr-0.5 h-4 w-4 animate-spin" />
      ) : (
        <Download className="mr-0.5 h-4 w-4" />
      )}
      {busy ? "Preparing PDF..." : "Download outline"}
    </button>
  );
}

/* ─────────────────────────── PDF generator ─────────────────────────── */

const BRAND_RGB = [0, 21, 255] as const; // #0015FF
const INK_RGB = [2, 3, 14] as const; // #02030E
const BODY_RGB = [60, 64, 79] as const;
const MUTED_RGB = [127, 134, 153] as const;
const HAIRLINE_RGB = [222, 226, 232] as const;
const YELLOW_RGB = [12, 255, 132] as const;

const PAGE_W = 210; // mm, A4
const PAGE_H = 297;
const MARGIN_X = 18;
const MARGIN_TOP = 18;
const MARGIN_BOTTOM = 18;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

async function generateOutlinePdf(course: Course): Promise<void> {
  // Dynamic import keeps jsPDF out of the main bundle.
  const { jsPDF } = await import("jspdf");

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  // Pre-load the black logo as a data URL so jsPDF can embed it.
  const logoDataUrl = await loadImageAsDataUrl("/labs-logo-black.png");

  let y = MARGIN_TOP;

  /* ── Header on page 1 ── */
  y = drawHeader(doc, logoDataUrl, y);

  /* ── Title block ── */
  y = drawTitleBlock(doc, course, y);

  /* ── Curriculum heading ── */
  y = ensureSpace(doc, y, 14, logoDataUrl);
  doc.setDrawColor(...HAIRLINE_RGB);
  doc.setLineWidth(0.25);
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  y += 6;
  doc.setTextColor(...BRAND_RGB);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("CURRICULUM", MARGIN_X, y);
  doc.setTextColor(...MUTED_RGB);
  doc.setFont("helvetica", "normal");
  const lessonCount = totalLessons(course);
  const meta = `${course.modules.length} modules · ${lessonCount} lessons`;
  const metaWidth = doc.getTextWidth(meta);
  doc.text(meta, PAGE_W - MARGIN_X - metaWidth, y);
  y += 8;

  /* ── Modules ── */
  for (let i = 0; i < course.modules.length; i++) {
    const mod = course.modules[i];
    y = drawModule(doc, mod, i, y, logoDataUrl);
  }

  /* ── Footers on every page ── */
  drawFooters(doc);

  /* ── Save ── */
  const filename = `Invollv-Labs-${course.slug}-outline.pdf`;
  doc.save(filename);
}

function totalLessons(course: Course): number {
  return course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
}

/* ────────────────────── Header band ────────────────────── */
function drawHeader(
  doc: import("jspdf").jsPDF,
  logoDataUrl: string,
  yStart: number
): number {
  const logoH = 9; // mm
  const logoRatio = 4.36;
  const logoW = logoH * logoRatio;

  // Black logo top-left
  try {
    doc.addImage(logoDataUrl, "PNG", MARGIN_X, yStart - 1, logoW, logoH);
  } catch {
    // Fall through silently — text wordmark is enough.
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...INK_RGB);
    doc.text("INVOLLV LABS", MARGIN_X, yStart + 6);
  }

  // Right side: small eyebrow + locality
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...BRAND_RGB);
  const eyebrow = "COURSE OUTLINE";
  const eyebrowW = doc.getTextWidth(eyebrow);
  doc.text(eyebrow, PAGE_W - MARGIN_X - eyebrowW, yStart + 2);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED_RGB);
  const subline = `Buea, Cameroon · ${new Date().getFullYear()}`;
  const sublineW = doc.getTextWidth(subline);
  doc.text(subline, PAGE_W - MARGIN_X - sublineW, yStart + 6.5);

  // Brand-blue rule under the header
  const ruleY = yStart + logoH + 4;
  doc.setDrawColor(...BRAND_RGB);
  doc.setLineWidth(0.8);
  doc.line(MARGIN_X, ruleY, PAGE_W - MARGIN_X, ruleY);

  return ruleY + 10;
}

/* ────────────────────── Title block ────────────────────── */
function drawTitleBlock(
  doc: import("jspdf").jsPDF,
  course: Course,
  yStart: number
): number {
  let y = yStart;

  // Category + level pill (text only, brand blue)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...BRAND_RGB);
  const eyebrow = `${course.category.toUpperCase()} · ${course.level.toUpperCase()}`;
  doc.text(eyebrow, MARGIN_X, y);
  y += 8;

  // Title in serif (Times) for the brand display feel
  doc.setFont("times", "normal");
  doc.setFontSize(28);
  doc.setTextColor(...INK_RGB);
  const titleLines = doc.splitTextToSize(course.name, CONTENT_W);
  doc.text(titleLines, MARGIN_X, y);
  y += titleLines.length * 10;

  // Tagline italic
  doc.setFont("times", "italic");
  doc.setFontSize(12);
  doc.setTextColor(...BODY_RGB);
  const taglineLines = doc.splitTextToSize(course.tagline, CONTENT_W);
  doc.text(taglineLines, MARGIN_X, y);
  y += taglineLines.length * 5.5;

  // Meta strip
  y += 5;
  const lessonCount = totalLessons(course);
  const items: { label: string; value: string }[] = [
    { label: "DURATION", value: course.duration },
    { label: "COHORT", value: course.cohort },
    { label: "MODULES", value: String(course.modules.length) },
    { label: "LESSONS", value: String(lessonCount) },
  ];
  const colW = CONTENT_W / items.length;
  items.forEach((it, i) => {
    const x = MARGIN_X + i * colW;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(...MUTED_RGB);
    doc.text(it.label, x, y);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...INK_RGB);
    doc.text(it.value, x, y + 5);
  });
  y += 12;

  return y;
}

/* ────────────────────── Module card ────────────────────── */
function drawModule(
  doc: import("jspdf").jsPDF,
  mod: { title: string; lessons: string[] },
  index: number,
  yIn: number,
  logoDataUrl: string
): number {
  const badgeSize = 7.5; // mm
  const titleHeight = 6.5;
  const lessonLineHeight = 5;
  // Estimate height required for the whole module so we can break pages cleanly.
  const lessonsWrapHeights = mod.lessons.map((l) => {
    const wrapped = doc.splitTextToSize(l, CONTENT_W - 8);
    return wrapped.length * lessonLineHeight;
  });
  const lessonsTotalH = lessonsWrapHeights.reduce((a, b) => a + b, 0);
  const moduleHeight = badgeSize + 6 + lessonsTotalH + 6;

  let y = ensureSpace(doc, yIn, moduleHeight, logoDataUrl);

  // Numbered badge (filled brand-blue square)
  doc.setFillColor(...BRAND_RGB);
  doc.roundedRect(MARGIN_X, y - badgeSize + 1.5, badgeSize, badgeSize, 1.5, 1.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  const num = String(index + 1).padStart(2, "0");
  const numW = doc.getTextWidth(num);
  doc.text(num, MARGIN_X + (badgeSize - numW) / 2, y - 1);

  // Module title next to badge
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...INK_RGB);
  const titleX = MARGIN_X + badgeSize + 4;
  const titleLines = doc.splitTextToSize(mod.title, CONTENT_W - (badgeSize + 4));
  doc.text(titleLines, titleX, y);

  y += Math.max(badgeSize, titleLines.length * titleHeight) + 3;

  // Lessons list
  const bulletX = MARGIN_X + 3;
  const textX = MARGIN_X + 7;
  for (let i = 0; i < mod.lessons.length; i++) {
    const lesson = mod.lessons[i];
    const wrapped = doc.splitTextToSize(lesson, CONTENT_W - 8);
    const needed = wrapped.length * lessonLineHeight;

    // Mid-lesson page break if the lesson would clip.
    y = ensureSpace(doc, y, needed, logoDataUrl);

    // Bullet dot
    doc.setFillColor(...BRAND_RGB);
    doc.circle(bulletX, y - 1.2, 0.7, "F");

    // Lesson text
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...BODY_RGB);
    doc.text(wrapped, textX, y);

    y += needed;
  }

  // Soft separator under the module
  y += 2;
  doc.setDrawColor(...HAIRLINE_RGB);
  doc.setLineWidth(0.2);
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  y += 6;

  return y;
}

/* ────────────────────── Pagination helpers ────────────────────── */
function ensureSpace(
  doc: import("jspdf").jsPDF,
  y: number,
  needed: number,
  logoDataUrl: string
): number {
  const limit = PAGE_H - MARGIN_BOTTOM - 12;
  if (y + needed <= limit) return y;
  doc.addPage();
  // Mini header on subsequent pages: just the wordmark + rule.
  const logoH = 6;
  const logoW = logoH * 4.36;
  try {
    doc.addImage(logoDataUrl, "PNG", MARGIN_X, MARGIN_TOP - 1, logoW, logoH);
  } catch {
    /* ignore */
  }
  doc.setDrawColor(...BRAND_RGB);
  doc.setLineWidth(0.4);
  doc.line(MARGIN_X, MARGIN_TOP + logoH + 2, PAGE_W - MARGIN_X, MARGIN_TOP + logoH + 2);
  return MARGIN_TOP + logoH + 10;
}

function drawFooters(doc: import("jspdf").jsPDF) {
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    const footY = PAGE_H - MARGIN_BOTTOM + 4;
    // Yellow accent micro-dot then brand info
    doc.setFillColor(...YELLOW_RGB);
    doc.circle(MARGIN_X + 0.8, footY - 1.5, 0.8, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...MUTED_RGB);
    doc.text(
      "Invollv Labs · Buea, Cameroon · labs.invollv.com",
      MARGIN_X + 3.5,
      footY
    );
    const right = `Page ${i} / ${pageCount}`;
    const rw = doc.getTextWidth(right);
    doc.text(right, PAGE_W - MARGIN_X - rw, footY);
  }
}

/* ────────────────────── Image helper ────────────────────── */
async function loadImageAsDataUrl(src: string): Promise<string> {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`Failed to load ${src}`);
  const blob = await res.blob();
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("Read error"));
    reader.readAsDataURL(blob);
  });
}
