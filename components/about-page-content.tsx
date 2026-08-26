"use client";

import { motion, useReducedMotion } from "framer-motion";
import MagicBento, { type BentoCardProps } from "./MagicBento";
import LogoLoop, { type LogoItem } from "./LogoLoop";
import ScrollExpand from "./ScrollExpand";

const bentoCards: BentoCardProps[] = [
  {
    label: "01 / About us",
    title: "Global Laurel Awards",
    description: "Sri Lanka’s premier recognition platform, honouring the people and organisations whose achievements elevate the nation.",
    color: "#cba9f5",
    tone: "lavender",
  },
  {
    label: "02 / Our vision",
    title: "Our Vision",
    description: "To be Sri Lanka’s leading national platform for recognising excellence, integrity and transformative impact.",
    color: "#bd55e3",
    tone: "orchid",
  },
  {
    label: "03 / Our mission",
    title: "Our Mission",
    description: "Honouring outstanding talent, promoting merit and national pride, and delivering a transparent, prestigious recognition process.",
    color: "#8b1aae",
    tone: "violet",
    featured: true,
  },
  {
    label: "04 / Founder message",
    title: "A message from the CEO & Founder",
    description: "We honour those who push boundaries, inspire change and set new benchmarks of excellence—building legacies, not just awards.",
    color: "#31063a",
    tone: "plum",
  },
];

const partnerSlots: LogoItem[] = [
  { name: "LUMINA", role: "Presenting partner", monogram: "L", markClass: "rounded-[38%_62%_56%_44%] bg-[#33214d] text-white", wordmarkClass: "tracking-[.17em]" },
  { name: "NORTHSTAR", role: "Hospitality partner", monogram: "✦", markClass: "rounded-full bg-[#f0c54e] text-[#33214d]", wordmarkClass: "tracking-[.09em]" },
  { name: "NEXORA", role: "Media partner", monogram: "N", markClass: "rotate-45 rounded-[.7rem] bg-[#5a7cd8] text-white", wordmarkClass: "tracking-[.2em]" },
  { name: "VERDANT", role: "Community partner", monogram: "V", markClass: "rounded-[50%_50%_50%_12%] bg-[#4d8d7b] text-white", wordmarkClass: "tracking-[.12em]" },
  { name: "SOLACE", role: "Impact partner", monogram: "S", markClass: "rounded-full border-2 border-[#a65f98] bg-transparent text-[#80446f]", wordmarkClass: "tracking-[.23em]" },
].map(({ name, role, monogram, markClass, wordmarkClass }) => ({
  title: `${name} — sample ${role.toLowerCase()}`,
  ariaLabel: `${name}, sample ${role.toLowerCase()}`,
  node: (
    <span className="flex items-center gap-3 whitespace-nowrap text-[#40354b]">
      <span className={`grid h-10 w-10 shrink-0 place-items-center text-[13px] font-black leading-none shadow-[0_7px_16px_rgba(61,44,95,.12)] ${markClass}`} aria-hidden="true">
        <span className={monogram === "N" ? "-rotate-45" : undefined}>{monogram}</span>
      </span>
      <span className="flex flex-col gap-1">
        <span className={`text-[12px] font-extrabold leading-none text-[#35283e] ${wordmarkClass}`}>{name}</span>
        <span className="text-[8px] font-bold uppercase leading-none tracking-[.15em] text-[#74657c]">Sample {role}</span>
      </span>
    </span>
  ),
}));

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export function AboutPageContent() {
  const shouldReduceMotion = useReducedMotion();
  const transition = shouldReduceMotion ? { duration: 0 } : { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="about-page-content mx-auto max-w-[1472px] pb-2">
      <section aria-label="What guides Global Laurel Awards" className="about-magic-bento px-1 pt-4 sm:px-5 sm:pt-6">
        <MagicBento
          cards={bentoCards}
          textAutoHide={false}
          enableStars
          enableSpotlight
          enableBorderGlow
          enableTilt={false}
          enableMagnetism={false}
          clickEffect
          spotlightRadius={400}
          particleCount={12}
          glowColor="214, 73, 238"
          disableAnimations={Boolean(shouldReduceMotion)}
        />
      </section>

      <section aria-labelledby="about-moment" className="about-moment-section mt-16 sm:mt-20">
        <motion.div {...reveal} transition={transition} className="mx-auto mb-7 flex max-w-[1472px] flex-wrap items-end justify-between gap-5 px-4 sm:px-9 lg:px-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#765ab3]">A shared standard of excellence</p>
            <h2 id="about-moment" className="display mt-2 max-w-4xl text-[clamp(2rem,3.2vw,3.5rem)] font-semibold leading-[.92] tracking-[-.05em] text-[#2a2133]">Recognition that honours the people moving Sri Lanka forward.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#5b5067]">A national stage for achievement, integrity and the impact that inspires what comes next.</p>
        </motion.div>
        <ScrollExpand
          className="about-scroll-expand about-scroll-expand--full-bleed"
          src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=88"
          alt="Guests celebrating together at an awards event"
          title="Excellence, brought into view."
          scrollHint="Scroll to reveal our purpose"
          startWidth={46}
          startHeight={60}
          startRadius={28}
          endRadius={0}
          mediaZoom={1.28}
          scrollDistance={shouldReduceMotion ? 0 : 0.82}
          holdDistance={shouldReduceMotion ? 0 : 0.18}
          smoothing={0.1}
          overlayScrim={0.55}
          useWindowScroll
          enabled={!shouldReduceMotion}
        >
          <div className="max-w-xl text-white">
            <p className="text-[10px] font-bold uppercase tracking-[.23em] text-white/65">Global Laurel Awards</p>
            <p className="display mt-4 text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-[.86] tracking-[-.055em]">Honouring achievement. Inspiring what comes next.</p>
            <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/80">A transparent national stage for talent, merit and meaningful progress.</p>
          </div>
        </ScrollExpand>
      </section>

      <section aria-labelledby="about-partners" className="px-4 pb-8 pt-16 sm:px-9 sm:pb-12 sm:pt-20 lg:px-12">
        <motion.div {...reveal} transition={transition} className="grid gap-5 border-t border-[#d8c9ed] pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,.8fr)] lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#765ab3]">Partner acknowledgements</p>
            <h2 id="about-partners" className="display mt-2 text-[clamp(2rem,3.2vw,3.4rem)] font-semibold leading-[.92] tracking-[-.05em] text-[#2a2133]">A stage for the people who make more possible.</h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-[#5b5067]">Illustrative sponsor lockups show how partner acknowledgements will appear once the 2026 roster is confirmed.</p>
        </motion.div>
        <div className="about-partner-strip mt-7 py-3">
          <LogoLoop
            logos={partnerSlots}
            speed={34}
            direction="left"
            logoHeight={40}
            gap={44}
            pauseOnHover={false}
            scaleOnHover
            ariaLabel="Illustrative sponsor logo samples"
          />
        </div>
      </section>
    </div>
  );
}
