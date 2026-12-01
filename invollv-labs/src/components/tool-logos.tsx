import type { ReactElement } from "react";

/**
 * Tool logo library.
 *
 * Each entry returns a 32×32 SVG icon so it slots cleanly into any rounded
 * badge. Real brand colours, simplified geometry — recognisability over
 * pixel-perfect replication. Anything not in the curated list falls back to
 * a clean two-letter monogram in a brand-tinted square.
 */

type LogoProps = { className?: string };
type LogoComponent = (props: LogoProps) => ReactElement;

/* ─────────────────── Real brand marks ─────────────────── */

function FigmaLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M11 6h5v10h-5a5 5 0 1 1 0-10z" fill="#F24E1E" />
      <path d="M16 6h5a5 5 0 0 1 0 10h-5z" fill="#FF7262" />
      <path d="M11 16h5v10a5 5 0 1 1 -5-5z" fill="#0ACF83" />
      <path d="M11 16a5 5 0 1 0 5 5V16z" fill="#A259FF" />
      <circle cx="21" cy="21" r="5" fill="#1ABCFE" />
    </svg>
  );
}

function FigJamLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="7" fill="#FFA629" />
      <circle cx="11" cy="14" r="3" fill="#FFFFFF" />
      <circle cx="21" cy="14" r="3" fill="#FFFFFF" />
      <path
        d="M9 19c1.5 2.5 4 4 7 4s5.5-1.5 7-4"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function WordPressLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="14" fill="#21759B" />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight={900}
        fontSize="16"
        fill="#FFFFFF"
      >
        W
      </text>
    </svg>
  );
}

function PhotoshopLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#001E36" />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight={900}
        fontSize="14"
        fill="#31A8FF"
      >
        Ps
      </text>
    </svg>
  );
}

function IllustratorLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#330000" />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight={900}
        fontSize="14"
        fill="#FF9A00"
      >
        Ai
      </text>
    </svg>
  );
}

function PremiereProLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#00005B" />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight={900}
        fontSize="14"
        fill="#9999FF"
      >
        Pr
      </text>
    </svg>
  );
}

function AfterEffectsLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#00005B" />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight={900}
        fontSize="14"
        fill="#D8A3FF"
      >
        Ae
      </text>
    </svg>
  );
}

function ChatGPTLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="7" fill="#10A37F" />
      {/* Stylised OpenAI petal mark */}
      <g fill="#FFFFFF">
        <path d="M16 7l3 1.7v3.5l-3 1.7-3-1.7v-3.5z" />
        <path d="M22.9 11l1.7 3-1.7 3-3 0-1.5-2.6 1.5-2.6z" />
        <path d="M22.9 19l-1.7 3-3.5 0-1.7-3 1.5-2.6 3 0z" />
        <path d="M16 25l-3-1.7v-3.5l3-1.7 3 1.7v3.5z" />
        <path d="M9.1 21l-1.7-3 1.7-3 3 0 1.5 2.6-1.5 2.6z" />
        <path d="M9.1 13l1.7-3 3.5 0 1.7 3-1.5 2.6-3 0z" />
      </g>
    </svg>
  );
}

function ClaudeLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="7" fill="#D97757" />
      {/* Anthropic burst */}
      <g fill="#FFFFFF">
        <path d="M16 5l1.6 9.4L16 18l-1.6-3.6z" />
        <path d="M27 16l-9.4 1.6L14 16l3.6-1.6z" />
        <path d="M16 27l-1.6-9.4L16 14l1.6 3.6z" />
        <path d="M5 16l9.4-1.6L18 16l-3.6 1.6z" />
      </g>
    </svg>
  );
}

function NotionLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#FFFFFF" stroke="#E5E7EB" />
      <text
        x="16"
        y="24"
        textAnchor="middle"
        fontFamily="ui-serif, Georgia, serif"
        fontWeight={900}
        fontSize="22"
        fill="#000000"
      >
        N
      </text>
    </svg>
  );
}

function WebflowLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#146EF5" />
      <path
        d="M4.5 11.5l3.2 10h2.5l2.1-6.4 2.1 6.4h2.5l3.2-10h-2.4l-1.9 6.6-2.1-6.6h-2.3l-2 6.6-1.9-6.6z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function FramerLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#000000" />
      <path d="M10 6h12v6.5H16.25z" fill="#FFFFFF" />
      <path d="M10 12.5h12L16.25 19H10z" fill="#FFFFFF" opacity="0.85" />
      <path d="M10 19h6.25V26z" fill="#FFFFFF" opacity="0.6" />
    </svg>
  );
}

function FirebaseLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#0B0B0B" />
      <path d="M9 22l5.4-15 2.7 5.5z" fill="#FFA000" />
      <path d="M9 22l11-4-3.2-3.7z" fill="#F57C00" />
      <path d="M9 22l13.5-2L19.4 8.5z" fill="#FFCA28" />
    </svg>
  );
}

function PythonLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#FFFFFF" />
      <path
        d="M16 5c-3.2 0-4 1.5-4 1.5v2.3h4v.5h-6c-1.5 0-2.7 1.2-2.7 4.6 0 3.4 1 4.5 2.7 4.5h1.5v-2.4c0-1.7 1.4-3 3-3h4c1.4 0 2.5-1.1 2.5-2.4V6.5C21 6.5 19.6 5 16 5zm-2.5 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
        fill="#3776AB"
      />
      <path
        d="M16 27c3.2 0 4-1.5 4-1.5v-2.3h-4v-.5h6c1.5 0 2.7-1.2 2.7-4.6 0-3.4-1-4.5-2.7-4.5h-1.5v2.4c0 1.7-1.4 3-3 3h-4c-1.4 0-2.5 1.1-2.5 2.4v4.6c0 0 1.4 1.5 5 1.5zm2.5-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
        fill="#FFD43B"
      />
    </svg>
  );
}

function BlenderLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#0B0B0B" />
      <circle cx="16" cy="18" r="7" fill="#EA7600" />
      <circle cx="14.5" cy="16" r="2.6" fill="#FFFFFF" />
      <circle cx="14.6" cy="16" r="1.2" fill="#0B0B0B" />
      <path d="M21 13l4-3-1 4-3 .5z" fill="#EA7600" />
    </svg>
  );
}

function CursorLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#000000" />
      <path
        d="M11 7l13.5 8L17 18.5l-2.5 8z"
        fill="#FFFFFF"
        opacity="0.92"
      />
    </svg>
  );
}

function ReplitLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#F26207" />
      <path d="M10 8h6a4 4 0 0 1 0 8h-2v8h-4z" fill="#FFFFFF" />
    </svg>
  );
}

function MazeLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#1D0E5C" />
      <path
        d="M8 22V10l4 4 4-4 4 4 4-4v12"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function YoastLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#A4286A" />
      <path d="M12 8h4l-5 16h-4z" fill="#FFFFFF" />
      <path d="M16 8h4l-2 6 1 2-2 8h-4z" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

function GoogleSearchConsoleLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#FFFFFF" />
      {/* Stylised Google G */}
      <path
        d="M22.7 16.2c0-.7-.1-1.4-.2-2H16v3.8h3.8a3.3 3.3 0 0 1-1.4 2.1v1.8h2.3a6.9 6.9 0 0 0 2-5.7z"
        fill="#4285F4"
      />
      <path
        d="M16 23a6.7 6.7 0 0 0 4.7-1.7l-2.3-1.8a4.2 4.2 0 0 1-6.3-2.2H9.8v1.8A7 7 0 0 0 16 23z"
        fill="#34A853"
      />
      <path
        d="M11.6 17.3a4.2 4.2 0 0 1 0-2.6v-1.8H9a7 7 0 0 0 0 6.2z"
        fill="#FBBC05"
      />
      <path
        d="M16 12.6a3.8 3.8 0 0 1 2.7 1l2-2A7 7 0 0 0 9 12.9l2.6 1.8a4.2 4.2 0 0 1 4.4-2z"
        fill="#EA4335"
      />
    </svg>
  );
}

function AhrefsLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#0066FF" />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight={900}
        fontSize="14"
        fill="#FFFFFF"
      >
        A
      </text>
      <circle cx="22" cy="22" r="2" fill="#FFCA1F" />
    </svg>
  );
}

function ElementorLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#92003B" />
      <rect x="9" y="9" width="3" height="14" fill="#FFFFFF" />
      <rect x="15" y="9" width="8" height="3" fill="#FFFFFF" />
      <rect x="15" y="14.5" width="8" height="3" fill="#FFFFFF" />
      <rect x="15" y="20" width="8" height="3" fill="#FFFFFF" />
    </svg>
  );
}

function WooCommerceLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#7F54B3" />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight={900}
        fontSize="13"
        fill="#FFFFFF"
      >
        Wc
      </text>
    </svg>
  );
}

function CapCutLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#000000" />
      <path d="M11 8a8 8 0 1 1 0 16" stroke="#3FA9FF" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="22" cy="16" r="3" fill="#3FA9FF" />
    </svg>
  );
}

function JupyterLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#FFFFFF" />
      <circle cx="9" cy="9" r="2" fill="#F37626" />
      <circle cx="23" cy="9" r="2" fill="#F37626" />
      <circle cx="23" cy="25" r="2" fill="#F37626" />
      <path
        d="M8 17c1.5 4 4.4 6 8 6s6.5-2 8-6"
        stroke="#F37626"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M8 15c1.5-4 4.4-6 8-6s6.5 2 8 6"
        stroke="#F37626"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/* ─────────────────── Monogram fallback ─────────────────── */

type Mono = { bg: string; fg: string; label: string };

const MONOGRAMS: Record<string, Mono> = {
  "screaming frog": { bg: "#1E7A2C", fg: "#FFFFFF", label: "Sf" },
  surfer: { bg: "#0CCAB4", fg: "#0B1E2D", label: "Sf" },
  pandas: { bg: "#150458", fg: "#FFCA1F", label: "Pd" },
  matplotlib: { bg: "#11557C", fg: "#FFFFFF", label: "Mp" },
  "cinema 4d": { bg: "#011A6A", fg: "#FFFFFF", label: "C4D" },
  octane: { bg: "#0E2434", fg: "#79E2FF", label: "Oc" },
  finsweet: { bg: "#FFD500", fg: "#0B0B0B", label: "Fs" },
};

function Monogram({ tool, className }: { tool: string; className?: string }) {
  const m = MONOGRAMS[tool.toLowerCase()] ?? {
    bg: "#1E2147",
    fg: "#FFFFFF",
    label: tool.slice(0, 2),
  };
  const fontSize = m.label.length >= 3 ? 9 : m.label.length === 2 ? 13 : 18;
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill={m.bg} />
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight={800}
        fontSize={fontSize}
        fill={m.fg}
      >
        {m.label}
      </text>
    </svg>
  );
}

/* ─────────────────── Public API ─────────────────── */

const LOGOS: Record<string, LogoComponent> = {
  figma: FigmaLogo,
  figjam: FigJamLogo,
  notion: NotionLogo,
  wordpress: WordPressLogo,
  photoshop: PhotoshopLogo,
  illustrator: IllustratorLogo,
  "premiere pro": PremiereProLogo,
  "after effects": AfterEffectsLogo,
  chatgpt: ChatGPTLogo,
  claude: ClaudeLogo,
  webflow: WebflowLogo,
  framer: FramerLogo,
  firebase: FirebaseLogo,
  python: PythonLogo,
  blender: BlenderLogo,
  cursor: CursorLogo,
  replit: ReplitLogo,
  maze: MazeLogo,
  yoast: YoastLogo,
  ahrefs: AhrefsLogo,
  elementor: ElementorLogo,
  woocommerce: WooCommerceLogo,
  capcut: CapCutLogo,
  "search console": GoogleSearchConsoleLogo,
  gsc: GoogleSearchConsoleLogo,
  jupyter: JupyterLogo,
};

export function ToolLogo({
  tool,
  className,
}: {
  tool: string;
  className?: string;
}) {
  const key = tool.trim().toLowerCase();
  const Logo = LOGOS[key];
  if (Logo) return <Logo className={className} />;
  return <Monogram tool={tool} className={className} />;
}
