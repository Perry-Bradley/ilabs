import { Globe } from "lucide-react";
import type { MentorSocials as Socials } from "@/lib/mentors";

/* Inline brand glyphs, lucide-react 1.x removed brand icons. */
function LinkedinGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .78 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45C23.21 24 24 23.22 24 22.27V1.73C24 .78 23.21 0 22.22 0Z" />
    </svg>
  );
}
function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37a4 4 0 1 1-4.73-4.73 4 4 0 0 1 4.73 4.73Z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
function GithubGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.05c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.24 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.27-5.23-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.17a10.95 10.95 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.37-5.25 5.66.41.35.78 1.05.78 2.12v3.14c0 .31.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/** Inline X / Behance / Dribbble glyphs, lucide-react doesn't ship these. */
function XGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.244 2H21.5l-7.51 8.582L23 22h-6.832l-5.348-6.99L4.7 22H1.443l8.043-9.193L1 2h6.99l4.835 6.4L18.244 2Zm-1.196 18h1.835L7.04 4H5.069l11.979 16Z" />
    </svg>
  );
}
function BehanceGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M9.45 6.4c.69 0 1.32.062 1.89.187.57.124 1.057.327 1.46.61.405.282.72.66.945 1.133.225.473.337 1.06.337 1.76 0 .76-.172 1.394-.517 1.9-.345.508-.857.923-1.537 1.246.93.27 1.62.74 2.07 1.41.45.67.675 1.475.675 2.418 0 .76-.149 1.42-.448 1.98-.299.56-.7 1.025-1.205 1.395-.504.37-1.082.645-1.732.825-.65.18-1.317.27-2.002.27H2V6.4h7.45Zm-.336 5.6c.564 0 1.027-.135 1.39-.405.362-.27.543-.71.543-1.32 0-.34-.062-.617-.187-.832a1.305 1.305 0 0 0-.508-.508 1.987 1.987 0 0 0-.74-.247 5.85 5.85 0 0 0-.872-.063H5.5V12h3.614Zm.225 5.8c.31 0 .608-.03.892-.09.285-.06.535-.158.75-.292.215-.135.388-.317.518-.547.13-.23.195-.524.195-.882 0-.704-.198-1.207-.594-1.508-.395-.301-.918-.451-1.566-.451H5.5v3.77h3.84ZM18.6 17.8c.485.47 1.184.704 2.097.704.654 0 1.218-.165 1.692-.495.475-.33.766-.679.875-1.046h2.336c-.374 1.16-.948 1.99-1.722 2.49-.774.5-1.71.75-2.808.75-.764 0-1.452-.122-2.067-.367a4.404 4.404 0 0 1-1.554-1.043 4.703 4.703 0 0 1-.985-1.62 5.997 5.997 0 0 1-.347-2.072c0-.73.116-1.41.349-2.04a4.873 4.873 0 0 1 .996-1.66 4.66 4.66 0 0 1 1.554-1.111c.604-.27 1.27-.405 2-.405.815 0 1.527.158 2.137.473.61.315 1.111.738 1.5 1.27.39.53.668 1.137.836 1.821.168.685.224 1.397.168 2.137h-6.92c.041.95.31 1.69.808 2.16ZM22.34 13.3c-.39-.426-.96-.64-1.71-.64-.49 0-.898.083-1.222.247a2.4 2.4 0 0 0-.787.609 2.18 2.18 0 0 0-.42.781c-.083.27-.132.51-.146.72h4.27c-.125-.665-.36-1.234-.985-1.717ZM17.86 7.7h5.4v1.5h-5.4V7.7Z" />
    </svg>
  );
}
function DribbbleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0Zm7.96 5.54c1.47 1.74 2.36 3.97 2.4 6.41-.34-.07-3.74-.76-7.16-.33-.08-.18-.15-.36-.23-.55-.21-.5-.45-1.01-.69-1.5 3.81-1.55 5.53-3.75 5.68-4.03ZM12 1.97c2.62 0 5.02.99 6.83 2.6-.13.18-1.68 2.24-5.35 3.62-1.69-3.1-3.56-5.64-3.86-6.04.78-.13 1.58-.18 2.38-.18ZM7.36 2.85c.29.4 2.13 2.94 3.83 5.96-4.78 1.27-9 1.25-9.46 1.24.66-3.16 2.79-5.78 5.63-7.2ZM1.5 12.03c0-.1 0-.21.01-.31.45.01 5.4.07 10.51-1.46.29.57.57 1.15.83 1.74-.13.04-.27.08-.4.13-5.28 1.7-8.08 6.36-8.32 6.74C2.43 17.27 1.5 14.75 1.5 12.03Zm5.04 7.49c.16-.27 1.94-3.74 7.74-5.76.02-.01.04-.01.06-.02 1.45 3.76 2.04 6.92 2.19 7.83-1.39.6-2.92.93-4.53.93-2.04 0-3.95-.54-5.46-1.5v.52Zm9.85.13c-.1-.6-.65-3.62-2-7.33 3.23-.51 6.05.33 6.41.45-.45 2.91-2.12 5.42-4.41 6.88Z" />
    </svg>
  );
}

type IconLink = {
  key: keyof Socials;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
};

const ICONS: IconLink[] = [
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinGlyph },
  { key: "x", label: "X (Twitter)", Icon: XGlyph },
  { key: "instagram", label: "Instagram", Icon: InstagramGlyph },
  { key: "behance", label: "Behance", Icon: BehanceGlyph },
  { key: "dribbble", label: "Dribbble", Icon: DribbbleGlyph },
  { key: "github", label: "GitHub", Icon: GithubGlyph },
  { key: "website", label: "Website", Icon: Globe },
];

export function MentorSocials({
  socials,
  name,
  size = "sm",
  theme = "dark",
}: {
  socials: Socials;
  name: string;
  size?: "sm" | "md";
  theme?: "dark" | "light";
}) {
  const links = ICONS.filter(({ key }) => Boolean(socials[key]));
  if (links.length === 0) return null;

  const dim = size === "md" ? "h-9 w-9" : "h-7 w-7";
  const icon = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <div className="flex items-center gap-1.5">
      {links.map(({ key, label, Icon }) => (
        <a
          key={key}
          href={socials[key] as string}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on ${label}`}
          className={`grid ${dim} place-items-center rounded-full transition-colors ${
            theme === "light"
              ? "bg-white text-black hover:bg-white/90"
              : "border border-white/[0.06] bg-white/[0.02] text-white/70 hover:border-brand/40 hover:bg-brand/10 hover:text-brand"
          }`}
        >
          <Icon className={icon} />
        </a>
      ))}
    </div>
  );
}
