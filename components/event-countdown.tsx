"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type EventCountdownProps = {
  /** ISO 8601 datetime with an explicit UTC offset, supplied by the event record. */
  startsAt?: string | null;
  /** IANA timezone used when displaying the approved event datetime. */
  timeZone?: string | null;
  className?: string;
};

type TimeRemaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const getTimeRemaining = (targetTime: number, currentTime: number): TimeRemaining => {
  const difference = Math.max(0, targetTime - currentTime);

  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
  };
};

const formatUnit = (value: number) => String(value).padStart(2, "0");

function FlipDigit({ digit }: { digit: string }) {
  const [displayedDigit, setDisplayedDigit] = useState(digit);
  const [previousDigit, setPreviousDigit] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (digit === displayedDigit) return;

    if (prefersReducedMotion) {
      setPreviousDigit(null);
      setDisplayedDigit(digit);
      return;
    }

    setPreviousDigit(displayedDigit);
    setDisplayedDigit(digit);
  }, [digit, displayedDigit, prefersReducedMotion]);

  return (
    <span className="countdown-flip-card" aria-hidden="true">
      <span className="countdown-flip-card__face countdown-flip-card__face--top"><span>{displayedDigit}</span></span>
      <span className="countdown-flip-card__face countdown-flip-card__face--bottom"><span>{displayedDigit}</span></span>
      {previousDigit && <>
          <motion.span
            key={`flip-top-${previousDigit}-${displayedDigit}`}
            className="countdown-flip-card__flap countdown-flip-card__flap--top"
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.65 }}
            style={{ transformOrigin: "bottom" }}
            onAnimationComplete={() => setPreviousDigit(null)}
          >
            <span>{previousDigit}</span>
          </motion.span>
          <motion.span
            key={`flip-bottom-${previousDigit}-${displayedDigit}`}
            className="countdown-flip-card__flap countdown-flip-card__flap--bottom"
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.65, delay: 0.08 }}
            style={{ transformOrigin: "top" }}
          >
            <span>{displayedDigit}</span>
          </motion.span>
      </>}
    </span>
  );
}

function CountdownUnit({ label, value }: { label: string; value: number }) {
  const digits = formatUnit(value).split("");

  return (
    <div className="shrink-0">
      <div className="flex justify-center gap-1">
        {digits.map((digit, index) => <FlipDigit key={`${label}-${index}`} digit={digit} />)}
      </div>
      <p className="mt-1.5 text-center text-[9px] font-bold uppercase tracking-[.14em] text-paper/45">{label}</p>
    </div>
  );
}

export function EventCountdown({ startsAt, timeZone, className = "" }: EventCountdownProps) {
  const targetTime = useMemo(() => {
    if (!startsAt) return null;
    const value = new Date(startsAt).getTime();
    return Number.isNaN(value) ? null : value;
  }, [startsAt]);
  const [currentTime, setCurrentTime] = useState<number | null>(null);

  useEffect(() => {
    if (!targetTime) return;

    const updateCurrentTime = () => setCurrentTime(Date.now());
    updateCurrentTime();
    const timer = window.setInterval(updateCurrentTime, 1_000);
    return () => window.clearInterval(timer);
  }, [targetTime]);

  const shouldReduceMotion = useReducedMotion();

  if (!targetTime) {
    return (
      <section aria-labelledby="event-countdown-title" className={`rounded-2xl border border-white/10 bg-white/[.04] p-5 text-paper ${className}`}>
        <p id="event-countdown-title" className="eyebrow text-[#c4b5fd]">Event date &amp; time</p>
        <p className="mt-3 text-lg font-semibold">Awaiting confirmation</p>
        <p className="mt-2 text-sm leading-6 text-paper/60">A live countdown will appear here once the ceremony date, time and timezone are approved.</p>
      </section>
    );
  }

  const remaining = getTimeRemaining(targetTime, currentTime ?? targetTime);
  const hasStarted = targetTime <= (currentTime ?? 0);
  const eventDate = new Intl.DateTimeFormat("en-AU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    ...(timeZone ? { timeZone, timeZoneName: "short" } : {}),
  }).format(new Date(targetTime));
  const accessibleRemaining = `${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes and ${remaining.seconds} seconds`;

  const countdownUnits = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Minutes", value: remaining.minutes },
    { label: "Seconds", value: remaining.seconds },
  ];

  return (
    <motion.section
      aria-label={`Event countdown for ${eventDate}`}
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-white/[.035] px-3 py-4 text-paper shadow-[inset_0_1px_0_rgba(255,255,255,.06)] sm:px-4 sm:py-5 ${className}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22, scale: 0.985, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.68, delay: shouldReduceMotion ? 0 : 0.54, ease: [0.22, 1, 0.36, 1] }}
    >
      {!shouldReduceMotion && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-[-35%] left-0 z-10 w-[22%] -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent mix-blend-screen" initial={{ opacity: 0, x: "-150%" }} animate={{ opacity: [0, 0.72, 0], x: "560%" }} transition={{ duration: 1.15, delay: 0.78, ease: [0.22, 1, 0.36, 1] }} />}
      {hasStarted ? (
        <p className="text-center text-2xl font-semibold">The ceremony is underway.</p>
      ) : (
        <div role="timer" aria-label={`Time remaining until the event: ${accessibleRemaining}`}>
          <span className="sr-only">Time remaining: {accessibleRemaining}</span>
          <div className="flex items-start justify-between gap-1 sm:gap-3" aria-hidden="true">
            {countdownUnits.map((unit, index) => (
              <motion.div key={unit.label} className="shrink-0" initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.82, rotateX: -18 }} animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }} transition={{ duration: shouldReduceMotion ? 0 : 0.52, delay: shouldReduceMotion ? 0 : 0.72 + index * 0.1, ease: [0.22, 1, 0.36, 1] }} style={{ transformOrigin: "50% 100%" }}>
                <CountdownUnit {...unit} />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.section>
  );
}
