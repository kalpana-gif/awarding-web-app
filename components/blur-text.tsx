"use client";

import { motion, useReducedMotion, type Easing, type Transition } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

type BlurTextProps = {
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  threshold?: number;
  rootMargin?: string;
  animationFrom?: Record<string, string | number>;
  animationTo?: Array<Record<string, string | number>>;
  easing?: Easing | Easing[];
  onAnimationComplete?: () => void;
  stepDuration?: number;
};

const buildKeyframes = (from: Record<string, string | number>, steps: Array<Record<string, string | number>>) => {
  const keys = new Set([...Object.keys(from), ...steps.flatMap((step) => Object.keys(step))]);
  return Object.fromEntries(Array.from(keys, (key) => [key, [from[key], ...steps.map((step) => step[key])]])) as Record<string, Array<string | number>>;
};

export function BlurText({
  text = "",
  delay = 90,
  className = "",
  animateBy = "words",
  direction = "top",
  threshold = 0.1,
  rootMargin = "0px",
  animationFrom,
  animationTo,
  easing = [0.22, 1, 0.36, 1],
  onAnimationComplete,
  stepDuration = 0.55,
}: BlurTextProps) {
  const elements = animateBy === "words" ? text.split(" ") : text.split("");
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    if (shouldReduceMotion) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.unobserve(entry.target);
      },
      { threshold, rootMargin },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin, shouldReduceMotion, threshold]);

  const defaultFrom = useMemo(
    () => direction === "top" ? { filter: "blur(12px)", opacity: 0, scale: 0.985, y: -14 } : { filter: "blur(12px)", opacity: 0, scale: 0.985, y: 14 },
    [direction],
  );
  const defaultTo = useMemo(
    () => [
      { filter: "blur(3px)", opacity: 0.58, scale: 0.997, y: direction === "top" ? -2 : 2 },
      { filter: "blur(0px)", opacity: 1, scale: 1, y: 0 },
    ],
    [direction],
  );
  const fromSnapshot = animationFrom ?? defaultFrom;
  const toSnapshots = animationTo ?? defaultTo;
  const keyframes = useMemo(() => buildKeyframes(fromSnapshot, toSnapshots), [fromSnapshot, toSnapshots]);
  const times = Array.from({ length: toSnapshots.length + 1 }, (_, index) => index / toSnapshots.length);

  return (
    <p ref={ref} className={`blur-text flex flex-wrap ${className}`}>
      {elements.map((segment, index) => {
        const transition: Transition = {
          duration: shouldReduceMotion ? 0 : stepDuration * toSnapshots.length,
          times,
          delay: shouldReduceMotion ? 0 : (index * delay) / 1_000,
          ease: easing,
        };

        return (
          <motion.span
            key={`${segment}-${index}`}
            initial={shouldReduceMotion ? false : fromSnapshot}
            animate={inView ? keyframes : fromSnapshot}
            transition={transition}
            onAnimationComplete={index === elements.length - 1 ? onAnimationComplete : undefined}
            style={{ display: "inline-block", willChange: "transform, filter, opacity" }}
          >
            {segment || "\u00A0"}
            {animateBy === "words" && index < elements.length - 1 && "\u00A0"}
          </motion.span>
        );
      })}
    </p>
  );
}
