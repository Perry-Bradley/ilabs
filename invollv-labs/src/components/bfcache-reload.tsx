"use client";

import { useEffect } from "react";

/**
 * When the user navigates away (e.g. to WhatsApp) and presses Back, the
 * browser may restore the page from the back-forward cache (bfcache).
 * Framer Motion's `viewport={{ once: true }}` animations have already fired
 * in the frozen snapshot, so elements stay invisible (opacity: 0, blur: 8px)
 * on restore.  Detecting `event.persisted` and doing a hard reload fixes it.
 */
export function BfcacheReload() {
  useEffect(() => {
    function onPageShow(e: PageTransitionEvent) {
      if (e.persisted) {
        window.location.reload();
      }
    }
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return null;
}
