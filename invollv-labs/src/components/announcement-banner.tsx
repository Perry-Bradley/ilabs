"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { APPLY_URL } from "@/lib/links";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Cohort announcement banner.
 *
 * Behaviour:
 *   - Visible by default on every fresh mount, no localStorage / sessionStorage,
 *     so a hard refresh always brings the banner back.
 *   - Re-shows on every route change inside the SPA, so navigating from
 *     /about to /courses also resets the banner if it had been dismissed.
 *   - Re-shows on bfcache restore (pageshow with persisted=true), in case
 *     the page is restored from the back-forward cache.
 *   - Collapses while the page is scrolled so the navbar can settle into its
 *     clean floating-pill state, then returns when scrolled back to the top.
 *   - Only goes away for good when the visitor clicks the X.
 */
export function AnnouncementBanner() {
  const pathname = usePathname();
  const [show, setShow] = useState(true);
  const [atTop, setAtTop] = useState(true);

  // Reset to shown on every route change so SPA navigation behaves like
  // a fresh load from the visitor's point of view.
  useEffect(() => {
    setShow(true);
  }, [pathname]);

  // Collapse the banner once the page is scrolled past the top, matching the
  // navbar's own scroll threshold so the two transition together.
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY <= 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Catch bfcache restores explicitly: in some browsers a back navigation
  // restores DOM and React state without remounting, so a useEffect alone
  // would not re-show the banner.
  useEffect(() => {
    const onPageShow = () => setShow(true);
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const dismiss = () => setShow(false);

  return (
    <AnimatePresence initial={false}>
      {show && atTop && (
        <motion.div
          key="announcement"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="pointer-events-auto overflow-hidden"
        >
          <div className="relative bg-gradient-to-r from-[#0015FF] via-[#4B5BFF] to-[#0015FF] text-white">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_100%_at_50%_50%,rgba(12,255,132,0.18),transparent_70%)]"
            />
            <div className="relative mx-auto flex w-[min(100%-1.5rem,72rem)] items-center justify-center gap-3 py-2 sm:py-2.5">
              <a
                href={APPLY_URL}
                className="flex min-w-0 items-center gap-2 text-[12px] font-medium sm:text-[13px]"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-300 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-300" />
                </span>
                <span className="truncate">
                  <span className="hidden sm:inline">
                    Currently enrolling for{" "}
                  </span>
                  <span className="sm:hidden">Enrolling </span>
                  <span className="font-semibold">Cohort 01</span>
                  <span className="hidden sm:inline">
                    {" "}
                    , apply before seats close
                  </span>
                  .
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 underline underline-offset-4 hover:text-yellow-300">
                  Apply <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
              <button
                type="button"
                onClick={dismiss}
                className="absolute right-0 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                aria-label="Dismiss announcement"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
