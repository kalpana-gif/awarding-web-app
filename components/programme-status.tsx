"use client";

import { motion, useReducedMotion } from "framer-motion";

const statusItems = [
  ["Programme status", "In development"],
  ["Event details", "To be confirmed"],
  ["Entry window", "Not yet announced"],
] as const;

export function ProgrammeStatus() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="glass-panel hero-status mt-8 grid gap-4 p-5 text-sm sm:grid-cols-3"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.985, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: shouldReduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Programme status"
    >
      {statusItems.map(([label, value], index) => (
        <motion.div
          key={label}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : 0.52 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow text-paper/45">{label}</p>
          <p className="mt-2 font-medium">{value}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
