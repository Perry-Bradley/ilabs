import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** "white" for dark surfaces (default), "black" for light surfaces. */
  variant?: "white" | "black";
  /** Display height in pixels. The width scales proportionally from the asset. */
  size?: number;
};

// Trimmed PNG natural dimensions: 3125 × 716 -> ~4.36 : 1
const RATIO = 4.36;

/**
 * Actual Invollv Labs wordmark, served from /public.
 * Uses next/image so it stays crisp on retina + is automatically optimised.
 */
export function Logo({ className, variant = "white", size = 30 }: LogoProps) {
  const src = variant === "white" ? "/labs-logo-white.png" : "/labs-logo-black.png";
  const width = Math.round(size * RATIO);
  return (
    <Image
      src={src}
      alt="Invollv Labs"
      priority
      height={size}
      width={width}
      sizes={`${width}px`}
      className={cn("shrink-0 select-none", className)}
    />
  );
}
