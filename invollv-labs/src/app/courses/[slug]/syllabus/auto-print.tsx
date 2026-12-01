"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FileDown, Loader2 } from "lucide-react";

/**
 * Auto-print orchestrator.
 *
 * When the syllabus page is opened with `?print=1` (the Download button on
 * the course detail page sets this), this component:
 *
 *   1. Shows a brief full-screen overlay so the visitor sees that something
 *      is happening (otherwise they would see the syllabus flash, then the
 *      print dialog pop, which feels broken).
 *   2. Waits one paint tick so fonts and images are committed.
 *   3. Calls `window.print()` to open the browser's Save-as-PDF dialog.
 *   4. Listens for `afterprint` to optionally close the tab if we opened it
 *      via JS (closes silently if the browser allows it; no-op otherwise).
 *
 * Without `?print=1` the component is a no-op so users can still browse
 * the syllabus as a normal page.
 */
export function AutoPrint() {
  const params = useSearchParams();
  const shouldPrint = params.get("print") === "1";
  const [showOverlay, setShowOverlay] = useState(shouldPrint);

  useEffect(() => {
    if (!shouldPrint) return;

    const printId = window.setTimeout(() => {
      window.print();
    }, 600);

    const hideId = window.setTimeout(() => {
      setShowOverlay(false);
    }, 1400);

    const onAfterPrint = () => {
      setShowOverlay(false);
      // Try to close the tab — works only if the browser opened it via JS.
      // If it was opened via target="_blank" from a same-origin click, most
      // modern browsers also allow it.
      try {
        window.close();
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("afterprint", onAfterPrint);

    return () => {
      window.clearTimeout(printId);
      window.clearTimeout(hideId);
      window.removeEventListener("afterprint", onAfterPrint);
    };
  }, [shouldPrint]);

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="print:hidden fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur"
          aria-live="polite"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0015FF] text-white">
              <FileDown className="h-6 w-6" />
            </span>
            <p className="font-display text-2xl text-[#02030E]">
              Preparing your{" "}
              <span className="italic text-[#0015FF]">syllabus PDF...</span>
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-gray-500">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              The print dialog will open in a moment. Choose <strong>Save as PDF</strong>.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
