"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ScrollIndicator() {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3">
      <span className="text-[9px] uppercase tracking-[0.28em] text-ivory/40">
        Scroll
      </span>
      <motion.div
        className="w-px h-14 bg-gradient-to-b from-gold/80 to-transparent"
        animate={{ scaleY: [1, 0.6, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "top" }}
      />
    </div>
  );
}
