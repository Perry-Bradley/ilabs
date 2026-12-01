"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/logo";
import { Magnetic } from "@/components/magnetic";
import { AnnouncementBanner } from "@/components/announcement-banner";
import { APPLY_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/mentors", label: "Mentors" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while overlay menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
    >
      <AnnouncementBanner />
      <div
        className={cn(
          "transition-all duration-500",
          scrolled ? "py-3" : "py-6"
        )}
      >
      <div className="mx-auto w-[min(100%-1.5rem,72rem)]">
        <div
          className={cn(
            "pointer-events-auto relative flex h-[68px] items-center justify-between gap-4 rounded-full px-5 transition-all duration-500 md:px-6",
            scrolled
              ? "border border-white/[0.10] bg-white/[0.06] shadow-[0_10px_40px_-12px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-2xl backdrop-saturate-150"
              : "border border-transparent bg-transparent"
          )}
        >
          <Link
            href="/"
            className="group flex items-center text-white"
            aria-label="Invollv Labs home"
          >
            <Logo size={24} />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white/75 transition-colors hover:text-foreground"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] ring-1 ring-inset ring-white/[0.06]"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Magnetic strength={0.35}>
              <a
                href={APPLY_URL}
                className="group inline-flex items-center gap-1 rounded-full bg-foreground py-1.5 pl-4 pr-1.5 text-[13px] font-medium text-background transition-colors hover:bg-white/90"
              >
                Apply
                <span className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </Magnetic>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/[0.06] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
      </div>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="pointer-events-auto fixed inset-0 z-40 flex flex-col bg-background md:hidden"
          >
            <div className="flex h-20 items-center justify-between px-6">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                aria-label="Invollv Labs home"
              >
                <Logo size={24} />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/80 hover:bg-white/[0.06]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center px-6">
              <ul className="space-y-2">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.15 + i * 0.07,
                      duration: 0.55,
                      ease: EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 font-display text-4xl leading-tight tracking-tight text-foreground"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 0.15 + NAV_LINKS.length * 0.07,
                  duration: 0.55,
                  ease: EASE,
                }}
                className="mt-10"
              >
                <a
                  href={APPLY_URL}
                  onClick={() => setOpen(false)}
                  className="group inline-flex w-fit items-center gap-1 rounded-full bg-foreground py-1.5 pl-5 pr-1.5 text-sm font-medium text-background"
                >
                  Apply now
                  <span className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </motion.div>
            </nav>

            <p className="px-6 pb-8 text-xs text-muted-foreground">
              Built in Buea, Cameroon
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
