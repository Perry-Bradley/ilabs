"use client";

import { Download } from "lucide-react";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="print:hidden inline-flex items-center gap-2 rounded-full bg-[#0015FF] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0015FF]/90 hover:shadow-lg active:scale-95"
    >
      <Download className="h-4 w-4" />
      Save as PDF
    </button>
  );
}
