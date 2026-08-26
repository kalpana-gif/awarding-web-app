"use client";

import { motion, useReducedMotion } from "framer-motion";
import ParticleText from "./ParticleText";

type TeamPageIntroProps = {
  title?: string;
  description?: string;
};

export function TeamPageIntro({
  title = "Our glamorous team",
  description = "Meet the people bringing warmth, precision and a little magic to every moment of the evening.",
}: TeamPageIntroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className="mx-auto w-[calc(100%-2rem)] max-w-[1800px] pb-6 sm:pb-8">
      <div className="grid w-full gap-4 rounded-[1.5rem] bg-transparent px-5 py-4 text-[#201927] sm:px-7 sm:py-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
        <div className="border-l-[3px] border-[#c4a9e9] pl-4 sm:pl-5">
          <motion.p
            className="text-[9px] font-bold uppercase tracking-[.25em] text-[#765ab3]"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            Global Laurel Awards 2026
          </motion.p>
          <motion.h1
            className="display mt-1 h-14 sm:h-16"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.08 }}
          >
            <ParticleText
              text={title}
              particleSize={2.2}
              density={4}
              color="#e9d5ff"
              highlightColor="#a78bfa"
              lightColor="#6f55ae"
              lightHighlightColor="#a78bfa"
              scatter={190}
              gatherDuration={1600}
              stagger={420}
              pointerRepel={42}
              repelRadius={120}
              idleDrift={0.8}
              trigger="mount"
              fontSize="clamp(2.25rem, 3.5vw, 3.5rem)"
              fontWeight={800}
              horizontalAlign="left"
              verticalAlign="center"
              className="!min-h-0"
              glow
            />
          </motion.h1>
          <motion.p
            className="mt-2 max-w-2xl text-sm leading-5 text-[#51475d]"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.2 }}
          >
            {description}
          </motion.p>
        </div>
        <motion.div
          className="border-t border-[#d8c9ed] pt-2.5 text-sm leading-5 text-[#5b5067] lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: shouldReduceMotion ? 0 : 0.28 }}
        >
          <p className="font-semibold text-[#2c2533]">Avenra Garden, Negombo</p>
          <p>July 24, 2026 · 4:00 PM</p>
        </motion.div>
      </div>
    </header>
  );
}
