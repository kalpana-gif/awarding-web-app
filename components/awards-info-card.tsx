"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "./icons";

export type AwardsInfoCardProps = {
  index: number;
  label: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
};

export function AwardsInfoCard({ index, label, title, description, href, linkLabel }: AwardsInfoCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      className="team-contact-card group relative h-[300px] overflow-hidden rounded-[1.5rem] bg-[var(--team-card-surface)] text-[var(--team-card-ink)] shadow-[0_24px_54px_rgba(44,29,73,.16)] ring-1 ring-[var(--team-card-border)] sm:h-[320px]"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 32, scale: 0.97 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={shouldReduceMotion ? undefined : { y: -10, scale: 1.012, zIndex: 1, boxShadow: "0 38px 76px rgba(80,58,150,.32)", transition: { type: "spring", stiffness: 320, damping: 23, mass: 0.72 } }}
      transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 180, damping: 20, delay: index * 0.09 }}
    >
      <div className="absolute inset-x-0 top-0 h-[48%] overflow-hidden" style={{ backgroundImage: "linear-gradient(115deg, var(--team-card-accent-start), var(--team-card-accent-end))" }}>
        <span className="absolute -left-[20%] -top-[40%] h-[100px] w-[100px] rounded-full border-[35px] border-white/10 blur-md transition-all duration-700 ease-out group-hover:left-[50%] group-hover:-top-[30%] group-hover:h-[140px] group-hover:w-[140px] group-hover:blur-none" aria-hidden="true" />
        <span className="absolute -right-12 -top-20 h-56 w-56 rounded-full border border-white/15 transition-transform duration-700 ease-out group-hover:scale-110" aria-hidden="true" />
      </div>

      <div className="relative flex h-full flex-col p-7 sm:p-9">
        <div className="max-w-[22rem] text-white">
          <p className="text-[9px] font-bold uppercase tracking-[.22em] text-white/65">{label}</p>
          <h2 className="mt-3 text-[clamp(1.5rem,2.6vw,2.2rem)] font-bold leading-[.94] tracking-[-.04em]">{title}</h2>
        </div>
        <p className="mt-auto max-w-[27rem] pr-3 text-[11px] leading-4 text-[var(--team-card-muted)]">{description}</p>
        <div className="mt-4 flex items-center gap-3 border-t border-[#c4a9e9]/55 pt-3">
          <Link href={href} className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-[var(--team-card-ink)] transition-transform duration-300 group-hover:translate-x-1">
            {linkLabel} <ArrowUpRight className="h-3.5 w-3.5 text-[#a78bfa]" />
          </Link>
          <span className="h-px min-w-0 flex-1 bg-gradient-to-r from-[#c4a9e9]/80 to-transparent" aria-hidden="true" />
        </div>
      </div>
    </motion.article>
  );
}
