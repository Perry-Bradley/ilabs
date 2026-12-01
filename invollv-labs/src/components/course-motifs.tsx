import type { ReactElement } from "react";

/**
 * Per-course visual motifs.
 *
 * Each motif is a self-contained SVG illustration that represents what
 * the course is about, rendered in white/translucent strokes and fills
 * so it reads cleanly when layered over the course's signature gradient.
 * No vendor brand marks — pure designed icon-illustrations.
 *
 * All motifs share a 280x180 viewBox so they swap in and out cleanly.
 */

type MotifProps = { className?: string };
type MotifComponent = (props: MotifProps) => ReactElement;

const VB = { width: 280, height: 180 };

/* ────────────────── shared helpers ────────────────── */
function frame({
  className,
  children,
}: {
  className?: string;
  children: ReactElement | ReactElement[];
}) {
  return (
    <svg
      viewBox={`0 0 ${VB.width} ${VB.height}`}
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

/* ────────────────── UI/UX Design ──────────────────
   Stacked screen frames showing a wireframe / hi-fi pair. */
function UiUxMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Back frame: desktop wireframe */}
        <rect x="44" y="34" width="170" height="100" rx="8" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.45)" />
        <rect x="56" y="48" width="40" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
        <rect x="56" y="60" width="100" height="6" rx="3" fill="rgba(255,255,255,0.30)" />
        <rect x="56" y="72" width="80" height="6" rx="3" fill="rgba(255,255,255,0.30)" />
        <rect x="56" y="92" width="50" height="22" rx="6" fill="rgba(255,255,255,0.40)" />
        <rect x="112" y="92" width="50" height="22" rx="6" fill="rgba(255,255,255,0.20)" />
        {/* Front frame: mobile hi-fi */}
        <rect x="178" y="56" width="62" height="110" rx="10" fill="rgba(255,255,255,0.95)" />
        <rect x="186" y="66" width="46" height="6" rx="3" fill="rgba(0,21,255,0.65)" />
        <rect x="186" y="78" width="34" height="6" rx="3" fill="rgba(15,18,40,0.5)" />
        <rect x="186" y="92" width="46" height="34" rx="6" fill="rgba(15,18,40,0.10)" />
        <rect x="186" y="92" width="22" height="16" rx="3" fill="rgba(0,21,255,0.85)" />
        <rect x="212" y="94" width="20" height="4" rx="2" fill="rgba(15,18,40,0.45)" />
        <rect x="212" y="102" width="14" height="4" rx="2" fill="rgba(15,18,40,0.3)" />
        <rect x="186" y="134" width="46" height="20" rx="6" fill="rgba(0,21,255,0.85)" />
      </g>
    ),
  });
}

/* ────────────────── WordPress ──────────────────
   A browser-style page with a clear header band and content blocks,
   nodding to the WP admin/builder aesthetic. */
function WordPressMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Browser window */}
        <rect x="34" y="28" width="212" height="124" rx="10" fill="rgba(255,255,255,0.95)" />
        {/* Top traffic-light dots */}
        <circle cx="48" cy="42" r="3" fill="rgba(15,18,40,0.4)" />
        <circle cx="58" cy="42" r="3" fill="rgba(15,18,40,0.3)" />
        <circle cx="68" cy="42" r="3" fill="rgba(15,18,40,0.2)" />
        <rect x="84" y="38" width="120" height="8" rx="4" fill="rgba(15,18,40,0.08)" />
        {/* Header band */}
        <rect x="34" y="56" width="212" height="22" fill="rgba(15,110,86,0.25)" />
        <rect x="50" y="62" width="36" height="10" rx="2" fill="rgba(15,18,40,0.55)" />
        <rect x="194" y="64" width="40" height="6" rx="3" fill="rgba(15,110,86,0.7)" />
        {/* Hero block */}
        <rect x="50" y="92" width="100" height="48" rx="4" fill="rgba(0,21,255,0.20)" />
        <rect x="160" y="92" width="76" height="22" rx="4" fill="rgba(15,18,40,0.08)" />
        <rect x="160" y="118" width="76" height="22" rx="4" fill="rgba(15,18,40,0.08)" />
      </g>
    ),
  });
}

/* ────────────────── Graphic Design ──────────────────
   A bold typographic poster, "Aa" with a colour-swatch ribbon below. */
function GraphicDesignMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        <rect x="56" y="22" width="168" height="118" rx="8" fill="rgba(255,255,255,0.95)" />
        <text
          x="140"
          y="100"
          textAnchor="middle"
          fontFamily="Georgia, ui-serif, serif"
          fontWeight={800}
          fontSize="86"
          fill="#0F1228"
        >
          Aa
        </text>
        {/* Colour swatches */}
        <rect x="76" y="124" width="22" height="22" rx="4" fill="#F24E1E" />
        <rect x="104" y="124" width="22" height="22" rx="4" fill="#FFB45A" />
        <rect x="132" y="124" width="22" height="22" rx="4" fill="#FACC15" />
        <rect x="160" y="124" width="22" height="22" rx="4" fill="#0015FF" />
        <rect x="188" y="124" width="22" height="22" rx="4" fill="#0F1228" />
      </g>
    ),
  });
}

/* ────────────────── Video Editing ──────────────────
   A big play triangle layered over a film-strip timeline. */
function VideoEditingMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Filmstrip body */}
        <rect x="36" y="50" width="208" height="80" rx="6" fill="rgba(255,255,255,0.95)" />
        {/* Sprocket holes */}
        {Array.from({ length: 10 }).map((_, i) => (
          <rect
            key={`top-${i}`}
            x={42 + i * 21}
            y="56"
            width="13"
            height="6"
            rx="2"
            fill="rgba(15,18,40,0.4)"
          />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <rect
            key={`bot-${i}`}
            x={42 + i * 21}
            y="118"
            width="13"
            height="6"
            rx="2"
            fill="rgba(15,18,40,0.4)"
          />
        ))}
        {/* Inner content cells */}
        <rect x="50" y="70" width="58" height="40" rx="3" fill="rgba(0,21,255,0.18)" />
        <rect x="174" y="70" width="58" height="40" rx="3" fill="rgba(0,21,255,0.18)" />
        {/* Play badge */}
        <circle cx="140" cy="90" r="26" fill="#0015FF" />
        <path d="M133 78l20 12-20 12z" fill="#FFFFFF" />
        {/* Waveform underneath */}
        <g stroke="rgba(255,255,255,0.65)" strokeLinecap="round" strokeWidth="2">
          <line x1="48" y1="148" x2="48" y2="160" />
          <line x1="56" y1="144" x2="56" y2="164" />
          <line x1="64" y1="146" x2="64" y2="162" />
          <line x1="72" y1="140" x2="72" y2="168" />
          <line x1="80" y1="148" x2="80" y2="160" />
          <line x1="88" y1="142" x2="88" y2="166" />
          <line x1="96" y1="146" x2="96" y2="162" />
          <line x1="104" y1="148" x2="104" y2="160" />
          <line x1="176" y1="146" x2="176" y2="162" />
          <line x1="184" y1="142" x2="184" y2="166" />
          <line x1="192" y1="148" x2="192" y2="160" />
          <line x1="200" y1="144" x2="200" y2="164" />
          <line x1="208" y1="146" x2="208" y2="162" />
          <line x1="216" y1="148" x2="216" y2="160" />
          <line x1="224" y1="142" x2="224" y2="166" />
          <line x1="232" y1="146" x2="232" y2="162" />
        </g>
      </g>
    ),
  });
}

/* ────────────────── AI Fluency ──────────────────
   Two stacked chat bubbles with sparkle accents. */
function AiFluencyMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Back bubble (assistant) */}
        <path
          d="M52 44h150a14 14 0 0 1 14 14v36a14 14 0 0 1 -14 14h-92l-22 18 4-18h-40a14 14 0 0 1 -14 -14V58a14 14 0 0 1 14-14z"
          fill="rgba(255,255,255,0.95)"
        />
        <rect x="68" y="62" width="80" height="6" rx="3" fill="rgba(15,18,40,0.55)" />
        <rect x="68" y="74" width="118" height="6" rx="3" fill="rgba(15,18,40,0.35)" />
        <rect x="68" y="86" width="92" height="6" rx="3" fill="rgba(15,18,40,0.35)" />
        {/* Front bubble (user / brand-blue) */}
        <path
          d="M118 116h114a14 14 0 0 1 14 14v22a14 14 0 0 1 -14 14h-90l-16 14 4-14h-12a14 14 0 0 1 -14 -14v-22a14 14 0 0 1 14-14z"
          fill="#0015FF"
        />
        <rect x="132" y="132" width="80" height="6" rx="3" fill="rgba(255,255,255,0.85)" />
        <rect x="132" y="144" width="56" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
        {/* Sparkles */}
        <g fill="rgba(12,255,132,0.95)">
          <path d="M40 24l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
          <path d="M240 28l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
          <path d="M228 96l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
        </g>
      </g>
    ),
  });
}

/* ────────────────── Brand Identity & Strategy ──────────────────
   A monogram tile next to its applications (business card / pattern). */
function BrandIdentityMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Main logo tile */}
        <rect x="42" y="32" width="110" height="110" rx="14" fill="rgba(255,255,255,0.95)" />
        <text
          x="97"
          y="106"
          textAnchor="middle"
          fontFamily="Georgia, ui-serif, serif"
          fontWeight={900}
          fontSize="74"
          fill="#0015FF"
        >
          IL
        </text>
        {/* Right column: variations / applications */}
        <rect x="166" y="32" width="74" height="34" rx="6" fill="rgba(255,255,255,0.95)" />
        <rect x="176" y="44" width="40" height="4" rx="2" fill="#0F1228" />
        <rect x="176" y="52" width="28" height="4" rx="2" fill="#0F1228" opacity="0.5" />
        <rect x="166" y="74" width="74" height="34" rx="6" fill="#0015FF" />
        <rect x="176" y="86" width="40" height="4" rx="2" fill="#FFFFFF" />
        <rect x="176" y="94" width="28" height="4" rx="2" fill="#FFFFFF" opacity="0.6" />
        <rect x="166" y="116" width="74" height="26" rx="6" fill="rgba(255,255,255,0.95)" />
        <circle cx="183" cy="129" r="6" fill="#F24E1E" />
        <circle cx="201" cy="129" r="6" fill="#FACC15" />
        <circle cx="219" cy="129" r="6" fill="#0015FF" />
      </g>
    ),
  });
}

/* ────────────────── Mobile Dev with AI ──────────────────
   A phone with a code/AI panel floating beside it. */
function MobileDevMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Phone */}
        <rect x="78" y="20" width="92" height="140" rx="14" fill="rgba(255,255,255,0.95)" />
        <rect x="108" y="28" width="32" height="4" rx="2" fill="rgba(15,18,40,0.35)" />
        <rect x="88" y="40" width="72" height="22" rx="4" fill="rgba(0,21,255,0.85)" />
        <rect x="88" y="68" width="72" height="38" rx="4" fill="rgba(15,18,40,0.08)" />
        <rect x="88" y="112" width="34" height="32" rx="4" fill="rgba(15,18,40,0.08)" />
        <rect x="126" y="112" width="34" height="32" rx="4" fill="rgba(0,21,255,0.20)" />
        {/* Floating AI panel */}
        <rect x="178" y="52" width="70" height="88" rx="8" fill="#0F1228" />
        <rect x="186" y="62" width="20" height="4" rx="2" fill="rgba(12,255,132,0.9)" />
        <rect x="186" y="74" width="54" height="4" rx="2" fill="rgba(255,255,255,0.7)" />
        <rect x="186" y="82" width="40" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
        <rect x="186" y="92" width="48" height="4" rx="2" fill="rgba(255,255,255,0.7)" />
        <rect x="186" y="100" width="32" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
        <rect x="186" y="118" width="54" height="16" rx="4" fill="#0015FF" />
      </g>
    ),
  });
}

/* ────────────────── SEO Masterclass ──────────────────
   Search bar above an ascending bar chart. */
function SeoMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Search bar */}
        <rect x="44" y="32" width="192" height="32" rx="16" fill="rgba(255,255,255,0.95)" />
        <circle cx="64" cy="48" r="7" fill="none" stroke="#0015FF" strokeWidth="3" />
        <line x1="69" y1="53" x2="76" y2="60" stroke="#0015FF" strokeWidth="3" strokeLinecap="round" />
        <rect x="82" y="44" width="120" height="8" rx="4" fill="rgba(15,18,40,0.12)" />
        {/* Ascending bars */}
        <g>
          <rect x="56" y="124" width="22" height="28" rx="3" fill="rgba(255,255,255,0.55)" />
          <rect x="88" y="114" width="22" height="38" rx="3" fill="rgba(255,255,255,0.7)" />
          <rect x="120" y="100" width="22" height="52" rx="3" fill="rgba(255,255,255,0.85)" />
          <rect x="152" y="86" width="22" height="66" rx="3" fill="#FFFFFF" />
          <rect x="184" y="72" width="22" height="80" rx="3" fill="#FACC15" />
          <rect x="216" y="86" width="22" height="66" rx="3" fill="rgba(255,255,255,0.55)" />
        </g>
        {/* Trend line */}
        <polyline
          points="67,140 99,128 131,114 163,98 195,82 227,98"
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="3 5"
        />
      </g>
    ),
  });
}

/* ────────────────── Data Analysis with Python ──────────────────
   Grid + line chart with circular data points. */
function DataMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Card */}
        <rect x="40" y="26" width="200" height="128" rx="10" fill="rgba(255,255,255,0.95)" />
        {/* Axes */}
        <line x1="56" y1="42" x2="56" y2="140" stroke="rgba(15,18,40,0.2)" strokeWidth="1.5" />
        <line x1="56" y1="140" x2="224" y2="140" stroke="rgba(15,18,40,0.2)" strokeWidth="1.5" />
        {/* Grid */}
        {[60, 90, 120].map((y) => (
          <line key={y} x1="60" y1={y} x2="224" y2={y} stroke="rgba(15,18,40,0.08)" strokeWidth="1" strokeDasharray="2 4" />
        ))}
        {/* Bars (background) */}
        <rect x="74" y="108" width="14" height="32" rx="2" fill="rgba(0,21,255,0.18)" />
        <rect x="104" y="92" width="14" height="48" rx="2" fill="rgba(0,21,255,0.18)" />
        <rect x="134" y="76" width="14" height="64" rx="2" fill="rgba(0,21,255,0.18)" />
        <rect x="164" y="68" width="14" height="72" rx="2" fill="rgba(0,21,255,0.18)" />
        <rect x="194" y="56" width="14" height="84" rx="2" fill="rgba(0,21,255,0.18)" />
        {/* Line + points */}
        <polyline
          points="80,108 110,92 140,76 170,68 200,56"
          fill="none"
          stroke="#0015FF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [80, 108],
          [110, 92],
          [140, 76],
          [170, 68],
          [200, 56],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#FFFFFF" stroke="#0015FF" strokeWidth="2.5" />
        ))}
      </g>
    ),
  });
}

/* ────────────────── 3D Motion Graphics & Rendering ──────────────────
   Isometric cube with an orbiting sphere shadow. */
function ThreeDMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Shadow ellipse */}
        <ellipse cx="140" cy="148" rx="76" ry="10" fill="rgba(0,0,0,0.25)" />
        {/* Cube — three visible faces */}
        <polygon
          points="140,30 220,72 220,140 140,180"
          fill="rgba(255,255,255,0.95)"
        />
        <polygon
          points="140,30 60,72 60,140 140,180"
          fill="rgba(255,255,255,0.78)"
        />
        <polygon
          points="60,72 140,114 220,72 140,30"
          fill="rgba(255,255,255,0.98)"
        />
        {/* Floating sphere */}
        <circle cx="62" cy="38" r="14" fill="#FACC15" />
        <circle cx="58" cy="34" r="4" fill="rgba(255,255,255,0.75)" />
        {/* Front-edge highlight */}
        <line x1="140" y1="114" x2="140" y2="180" stroke="rgba(0,21,255,0.45)" strokeWidth="1.5" />
      </g>
    ),
  });
}

/* ────────────────── Web Career Ignite ──────────────────
   Layered devices showing the full web-pro stack. */
function WebCareerMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Back: desktop */}
        <rect x="34" y="32" width="172" height="100" rx="8" fill="rgba(255,255,255,0.95)" />
        <rect x="34" y="32" width="172" height="12" rx="8" fill="rgba(15,18,40,0.5)" />
        <rect x="46" y="56" width="56" height="8" rx="4" fill="rgba(0,21,255,0.8)" />
        <rect x="46" y="72" width="92" height="6" rx="3" fill="rgba(15,18,40,0.20)" />
        <rect x="46" y="84" width="76" height="6" rx="3" fill="rgba(15,18,40,0.20)" />
        <rect x="46" y="100" width="48" height="22" rx="4" fill="rgba(0,21,255,0.85)" />
        {/* Middle: tablet */}
        <rect x="148" y="60" width="80" height="100" rx="8" fill="rgba(255,255,255,0.95)" />
        <rect x="156" y="72" width="64" height="60" rx="4" fill="rgba(0,21,255,0.18)" />
        <rect x="156" y="138" width="40" height="6" rx="3" fill="rgba(15,18,40,0.35)" />
        {/* Front: phone */}
        <rect x="194" y="78" width="50" height="86" rx="8" fill="rgba(255,255,255,0.98)" />
        <rect x="204" y="92" width="30" height="40" rx="4" fill="#0015FF" />
        <rect x="204" y="138" width="30" height="6" rx="3" fill="rgba(15,18,40,0.35)" />
        <rect x="204" y="150" width="22" height="6" rx="3" fill="rgba(15,18,40,0.22)" />
      </g>
    ),
  });
}

/* ────────────────── Framer Masterclass ──────────────────
   Browser with smart-animate motion arrows. */
function FramerMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Window */}
        <rect x="34" y="28" width="212" height="124" rx="10" fill="rgba(255,255,255,0.95)" />
        <circle cx="48" cy="42" r="3" fill="rgba(15,18,40,0.4)" />
        <circle cx="58" cy="42" r="3" fill="rgba(15,18,40,0.3)" />
        <circle cx="68" cy="42" r="3" fill="rgba(15,18,40,0.2)" />
        {/* Hero block */}
        <rect x="50" y="64" width="80" height="72" rx="6" fill="rgba(0,21,255,0.18)" />
        <rect x="62" y="78" width="56" height="8" rx="4" fill="rgba(0,21,255,0.7)" />
        <rect x="62" y="92" width="40" height="6" rx="3" fill="rgba(15,18,40,0.45)" />
        {/* Right card */}
        <rect x="148" y="76" width="84" height="56" rx="6" fill="#0F1228" />
        <rect x="158" y="88" width="48" height="6" rx="3" fill="rgba(12,255,132,0.95)" />
        <rect x="158" y="98" width="36" height="4" rx="2" fill="rgba(255,255,255,0.55)" />
        <rect x="158" y="106" width="44" height="4" rx="2" fill="rgba(255,255,255,0.55)" />
        {/* Motion arrows / curves */}
        <path
          d="M132 88 C 142 56, 168 56, 180 76"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
        <path d="M178 70l6 6 -8 2z" fill="rgba(255,255,255,0.85)" />
        <path
          d="M132 116 C 142 152, 168 152, 180 130"
          fill="none"
          stroke="rgba(12,255,132,0.85)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
      </g>
    ),
  });
}

/* ────────────────── Webflow Masterclass ──────────────────
   Layout grid revealing a designed page. */
function WebflowMotif({ className }: MotifProps) {
  return frame({
    className,
    children: (
      <g>
        {/* Page card */}
        <rect x="40" y="20" width="200" height="140" rx="10" fill="rgba(255,255,255,0.95)" />
        {/* Grid columns overlay */}
        <g stroke="rgba(0,21,255,0.3)" strokeDasharray="2 4" strokeWidth="1">
          <line x1="76" y1="20" x2="76" y2="160" />
          <line x1="116" y1="20" x2="116" y2="160" />
          <line x1="156" y1="20" x2="156" y2="160" />
          <line x1="196" y1="20" x2="196" y2="160" />
        </g>
        {/* Header */}
        <rect x="56" y="36" width="168" height="22" rx="4" fill="rgba(15,18,40,0.10)" />
        <rect x="64" y="44" width="42" height="6" rx="3" fill="#0015FF" />
        <rect x="156" y="44" width="60" height="6" rx="3" fill="rgba(15,18,40,0.35)" />
        {/* Two-column section */}
        <rect x="56" y="70" width="84" height="50" rx="6" fill="rgba(0,21,255,0.20)" />
        <rect x="148" y="70" width="76" height="22" rx="4" fill="rgba(15,18,40,0.12)" />
        <rect x="148" y="98" width="76" height="22" rx="4" fill="rgba(15,18,40,0.12)" />
        {/* Footer */}
        <rect x="56" y="130" width="168" height="14" rx="4" fill="rgba(15,18,40,0.06)" />
      </g>
    ),
  });
}

/* ────────────────── public API ────────────────── */
const MOTIFS: Record<string, MotifComponent> = {
  "ui-ux": UiUxMotif,
  "wordpress": WordPressMotif,
  "graphic-design": GraphicDesignMotif,
  "video-editing": VideoEditingMotif,
  "ai-fluency": AiFluencyMotif,
  "brand-identity-and-strategy": BrandIdentityMotif,
  "mobile-dev-with-ai": MobileDevMotif,
  "seo-masterclass": SeoMotif,
  "data-analysis-python": DataMotif,
  "3d-motion-graphics": ThreeDMotif,
  "web-career-ignite": WebCareerMotif,
  "framer-masterclass": FramerMotif,
  "webflow-masterclass": WebflowMotif,
};

/** Pick the right motif for the course; falls back to UI/UX motif. */
export function CourseMotif({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const Motif = MOTIFS[slug] ?? UiUxMotif;
  return <Motif className={className} />;
}
