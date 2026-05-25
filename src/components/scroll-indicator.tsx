"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function ScrollIndicator() {
  return (
    <span className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/40">
      Scroll
      <motion.span
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.span>
    </span>
  );
}
