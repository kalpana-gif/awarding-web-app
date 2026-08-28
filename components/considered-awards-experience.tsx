"use client";

import { useReducedMotion } from "framer-motion";
import ScrollExpand from "./ScrollExpand";

const commitments = [
  {
    number: "01",
    title: "Clear from the outset",
    description: "Eligibility, evidence and key dates are easy to find before anyone commits the time to enter.",
  },
  {
    number: "02",
    title: "Fair in review",
    description: "Published criteria give entrants and judges the same shared standard for recognising meaningful work.",
  },
  {
    number: "03",
    title: "Respectful in every detail",
    description: "Accessible journeys, useful updates and consent-led profiles keep people informed and in control.",
  },
];

export function ConsideredAwardsExperience() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section aria-label="A more considered awards experience" className="w-full pt-0">
      <ScrollExpand
        className="home-scroll-expand"
        src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2200&q=88"
        alt="Audience gathered beneath the lights at an awards ceremony"
        title="Recognition should be easy to trust."
        scrollHint="Scroll to see how trust is built"
        startWidth={48}
        startHeight={62}
        startRadius={28}
        endRadius={0}
        mediaZoom={1.24}
        scrollDistance={shouldReduceMotion ? 0 : 0.82}
        holdDistance={shouldReduceMotion ? 0 : 0.18}
        smoothing={0.1}
        overlayScrim={0.7}
        useWindowScroll
        enabled={!shouldReduceMotion}
      >
        <div className="w-full max-w-6xl text-white">
          <p className="text-[10px] font-bold uppercase tracking-[.23em] text-white/65">A fairer starting line</p>
          <h3 className="display mx-auto mt-4 max-w-4xl text-[clamp(2.15rem,5.1vw,5rem)] font-semibold leading-[.87] tracking-[-.055em]">The strongest entries begin with clarity, not guesswork.</h3>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/80 sm:text-base">When the programme is clear, people can focus their energy on the work that matters—not on decoding the process around it.</p>

          <div className="mt-7 grid grid-cols-3 gap-2 text-left sm:mt-8 sm:gap-4">
            {commitments.map(({ number, title, description }) => (
              <article key={number} className="border border-white/25 bg-black/20 p-3 backdrop-blur-sm sm:p-5">
                <p className="font-mono text-[10px] text-white/55">{number}</p>
                <h4 className="mt-3 text-[11px] font-bold leading-tight text-white sm:mt-8 sm:text-base">{title}</h4>
                <p className="mt-2 hidden text-xs leading-5 text-white/70 sm:block sm:text-sm">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </ScrollExpand>
    </section>
  );
}
