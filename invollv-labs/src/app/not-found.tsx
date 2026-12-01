"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Home,
  Play,
  RotateCcw,
  Trophy,
  Zap,
} from "lucide-react";

const TARGET_HITS = 4;
const TARGET_SIZE = 88; // px
const BASE_SPEED = 260; // px/s
const SPEED_PER_HIT = 70; // additional px/s per successful hit
const BEST_KEY = "labs-404-arcade-best";

type Particle = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

export default function NotFoundPage() {
  const arenaRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLButtonElement>(null);
  const posRef = useRef({ x: 120, y: 120 });
  const velRef = useRef({ vx: BASE_SPEED, vy: BASE_SPEED * 0.7 });
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);

  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [started, setStarted] = useState(false);

  const won = hits >= TARGET_HITS;

  // Load best score
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(BEST_KEY);
      if (stored) setBest(parseInt(stored, 10) || 0);
    } catch {
      /* private mode */
    }
  }, []);

  // Center the target once arena exists
  useEffect(() => {
    const center = () => {
      const el = arenaRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;
      posRef.current.x = rect.width / 2;
      posRef.current.y = rect.height / 2;
    };
    center();
    window.addEventListener("resize", center);
    return () => window.removeEventListener("resize", center);
  }, []);

  // RAF loop, smooth physics, bounces off the arena walls.
  // Position lives in a ref + DOM transform to avoid 60fps React re-renders.
  const animate = useCallback(
    (now: number) => {
      const last = lastTimeRef.current || now;
      const dt = Math.min(0.05, (now - last) / 1000);
      lastTimeRef.current = now;

      const arenaEl = arenaRef.current;
      const targetEl = targetRef.current;

      if (arenaEl && targetEl) {
        const rect = arenaEl.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        const r = TARGET_SIZE / 2;

        if (started && !won && w > 0 && h > 0) {
          posRef.current.x += velRef.current.vx * dt;
          posRef.current.y += velRef.current.vy * dt;

          if (posRef.current.x - r < 0) {
            posRef.current.x = r;
            velRef.current.vx = Math.abs(velRef.current.vx);
          } else if (posRef.current.x + r > w) {
            posRef.current.x = w - r;
            velRef.current.vx = -Math.abs(velRef.current.vx);
          }
          if (posRef.current.y - r < 0) {
            posRef.current.y = r;
            velRef.current.vy = Math.abs(velRef.current.vy);
          } else if (posRef.current.y + r > h) {
            posRef.current.y = h - r;
            velRef.current.vy = -Math.abs(velRef.current.vy);
          }
        }

        targetEl.style.transform = `translate3d(${
          posRef.current.x - r
        }px, ${posRef.current.y - r}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    },
    [started, won]
  );

  useEffect(() => {
    lastTimeRef.current = 0;
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  const spawnParticles = (x: number, y: number) => {
    const count = 10;
    const burst: Particle[] = Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (i % 2) * 0.18;
      const speed = 90 + ((i * 13) % 80);
      return {
        id: Date.now() * 100 + i,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      };
    });
    setParticles((prev) => [...prev, ...burst]);
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !burst.find((b) => b.id === p.id)));
    }, 700);
  };

  const speedUp = (nextHits: number) => {
    const dirX = Math.sign(velRef.current.vx) || 1;
    const dirY = Math.sign(velRef.current.vy) || 1;
    const newSpeed = BASE_SPEED + SPEED_PER_HIT * nextHits;
    velRef.current.vx = dirX * newSpeed;
    velRef.current.vy = dirY * newSpeed * 0.72;
  };

  const startGame = () => {
    // Reset velocity direction randomly so each run feels fresh.
    const baseAngle = Math.random() * Math.PI * 2;
    velRef.current.vx = Math.cos(baseAngle) * BASE_SPEED;
    velRef.current.vy = Math.sin(baseAngle) * BASE_SPEED * 0.7;
    setStarted(true);
  };

  const onHit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!started || won) return;
    const nextHits = Math.min(TARGET_HITS, hits + 1);
    const nextStreak = streak + 1;
    const multiplier = Math.min(4, nextStreak);
    const points = 100 * multiplier;
    const nextScore = score + points;

    setHits(nextHits);
    setStreak(nextStreak);
    setScore(nextScore);
    speedUp(nextHits);
    spawnParticles(posRef.current.x, posRef.current.y);

    if (nextHits >= TARGET_HITS && nextScore > best) {
      setBest(nextScore);
      try {
        window.localStorage.setItem(BEST_KEY, String(nextScore));
      } catch {
        /* ignore */
      }
    }
  };

  const onArenaClick = () => {
    // Only count missed clicks while actively playing. Pre-start clicks
    // do nothing so the press-start screen is not accidentally bypassed.
    if (!started || won) return;
    setMisses((m) => m + 1);
    setStreak(0);
  };

  const restart = () => {
    setHits(0);
    setMisses(0);
    setStreak(0);
    setScore(0);
    setStarted(false);
    velRef.current.vx = BASE_SPEED;
    velRef.current.vy = BASE_SPEED * 0.7;
    const el = arenaRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      posRef.current.x = rect.width / 2;
      posRef.current.y = rect.height / 2;
    }
  };

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-background text-foreground">
      {/* Backgrounds */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,#0A1140_0%,#05071F_45%,var(--background)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#0015FF]/[0.10] blur-[180px]"
      />

      <div className="container-wide flex min-h-[100svh] flex-col pb-10 pt-36 md:pt-44">


        {/* Title block */}
        <div className="mt-8 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
          <h1
            className="font-display text-[5rem] leading-[0.9] tracking-tighter text-white sm:text-[7rem] md:text-[9rem]"
            style={{ fontWeight: 400 }}
          >
            <span className="text-brand">4</span>0<span className="italic text-brand">4</span>
          </h1>
          <p className="mt-4 max-w-xl text-balance text-base text-white/65 sm:mt-6 sm:text-lg">
            Looks like you&apos;re lost. Tap the bouncing{" "}
            <span className="font-display italic text-yellow-300">0</span>{" "}
            {TARGET_HITS} times and we&apos;ll send you back home.
          </p>
        </div>



        {/* Arena */}
        <div
          ref={arenaRef}
          onClick={onArenaClick}
          className="relative mt-4 flex flex-1 select-none overflow-hidden rounded-2xl border border-white/[0.10] bg-[#02030E]"
          aria-label="404 arcade game"
          style={{ minHeight: "min(60svh, 540px)" }}
        >
          {/* Big static 4 _ 4 backdrop */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-4 sm:gap-8 md:gap-10">
              <span
                className="font-display text-[26vw] leading-none tracking-tight text-white/[0.035] sm:text-[16rem]"
                style={{ fontWeight: 400 }}
              >
                4
              </span>
              <span
                className="font-display text-[26vw] leading-none tracking-tight text-transparent sm:text-[16rem]"
                style={{ fontWeight: 400 }}
              >
                0
              </span>
              <span
                className="font-display text-[26vw] leading-none tracking-tight text-white/[0.035] sm:text-[16rem]"
                style={{ fontWeight: 400 }}
              >
                4
              </span>
            </div>
          </div>

          {/* CRT scanlines */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 mix-blend-overlay opacity-40"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 3px)",
            }}
          />
          {/* CRT vignette */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(ellipse 90% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
            }}
          />

          {/* Press Start card, shown only when game has not yet started */}
          {!started && !won && (
            <div className="absolute inset-0 z-30 flex items-center justify-center p-6">
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-md rounded-3xl border border-white/[0.10] bg-[#02030E]/85 px-6 py-8 text-center shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:px-10 sm:py-10"
              >
                <motion.p
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="font-mono text-[11px] uppercase tracking-[0.42em] text-yellow-300"
                >
                  ▸ Insert coin ◂
                </motion.p>
                <h2
                  className="mt-5 font-display text-4xl leading-tight tracking-tight text-white sm:text-5xl"
                  style={{ fontWeight: 400 }}
                >
                  PRESS START
                </h2>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-white/65">
                  Hit the bouncing{" "}
                  <span className="font-display italic text-yellow-300">0</span>{" "}
                  {TARGET_HITS} times. Streak combos score higher.
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    startGame();
                  }}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-yellow-300 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#02030E] shadow-[0_18px_40px_-12px_rgba(12,255,132,0.55)] transition-all hover:-translate-y-0.5 hover:bg-yellow-200 hover:shadow-[0_22px_50px_-12px_rgba(12,255,132,0.75)] active:translate-y-0"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Start game
                </button>
                {best > 0 && (
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                    Personal best · {String(best).padStart(5, "0")}
                  </p>
                )}
              </motion.div>
            </div>
          )}

          {/* Particles */}
          {particles.map((p) => (
            <span
              key={p.id}
              aria-hidden
              className="pointer-events-none absolute z-30 h-2 w-2 rounded-full bg-yellow-300 shadow-[0_0_8px_2px_rgba(12,255,132,0.55)]"
              style={
                {
                  left: p.x,
                  top: p.y,
                  animation:
                    "labs-particle-burst 600ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
                  "--px": `${p.vx * 0.6}px`,
                  "--py": `${p.vy * 0.6}px`,
                } as CSSProperties
              }
            />
          ))}

          {/* Target. RAF moves it via transform. Hidden until game starts so
              it cannot collide visually with the press-start card. */}
          <button
            ref={targetRef}
            type="button"
            onClick={onHit}
            disabled={!started || won}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: TARGET_SIZE,
              height: TARGET_SIZE,
              willChange: "transform",
            }}
            className={`z-20 grid place-items-center rounded-full bg-yellow-300 font-display text-6xl text-[#02030E] shadow-[0_22px_55px_-12px_rgba(12,255,132,0.65)] outline-none ring-4 ring-yellow-300/40 transition-opacity duration-300 hover:ring-yellow-300/70 ${
              started && !won
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }`}
            aria-label="Catch the bouncing zero"
            aria-hidden={!started || won ? "true" : undefined}
          >
            0
          </button>

          {/* Victory overlay */}
          <AnimatePresence>
            {won && (
              <motion.div
                key="win"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#02030E]/85 px-6 text-center backdrop-blur"
              >
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="font-mono text-xs uppercase tracking-[0.32em] text-yellow-300"
                >
                  Stage cleared
                </motion.p>
                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="mt-4 font-display text-5xl leading-tight tracking-tight text-white sm:text-7xl"
                  style={{ fontWeight: 400 }}
                >
                  YOU <span className="italic text-brand">WIN.</span>
                </motion.h2>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="mt-5 font-mono text-base text-white/75 sm:text-lg"
                >
                  Final score ·{" "}
                  <span className="text-yellow-300">
                    {String(score).padStart(5, "0")}
                  </span>
                  {score === best && score > 0 && (
                    <span className="ml-3 inline-flex items-center gap-1 rounded-full border border-yellow-400/40 bg-yellow-500/10 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-yellow-300">
                      <Zap className="h-3 w-3" /> New high
                    </span>
                  )}
                </motion.p>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                  className="mt-8 flex flex-wrap items-center justify-center gap-3"
                >
                  <Link
                    href="/"
                    className="group inline-flex items-center gap-1 rounded-full bg-foreground py-1.5 pl-4 pr-1.5 text-sm font-medium text-background transition-colors hover:bg-white/90 sm:pl-6"
                  >
                    Home
                    <span className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45">
                      <Home className="h-4 w-4" />
                    </span>
                  </Link>
                  <Link
                    href="/courses"
                    className="group inline-flex items-center gap-1 rounded-full border border-white/20 bg-transparent py-1.5 pl-4 pr-1.5 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.05] sm:pl-6"
                  >
                    Courses
                    <span className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-foreground transition-transform duration-300 group-hover:rotate-45">
                      <Compass className="h-4 w-4" />
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-500/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-yellow-300 transition-colors hover:bg-yellow-500/15"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Insert coin · Play again
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Escape hatch */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-white/55">
          <p className="text-xs">
            Not in a game mood? You can{" "}
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-white/85 underline underline-offset-4 hover:text-white"
            >
              just take me home <ArrowRight className="h-3 w-3" />
            </Link>
            .
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
            Invollv Labs · Buea Arcade · v1.0
          </p>
        </div>
      </div>

      {/* Particle keyframes */}
      <style>{`
        @keyframes labs-particle-burst {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate3d(var(--px), var(--py), 0) scale(0.3);
          }
        }
      `}</style>
    </div>
  );
}

