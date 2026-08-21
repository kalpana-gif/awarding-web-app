"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";

export type SegmentedRadioOption<T extends string> = {
  value: T;
  label: string;
  disabled?: boolean;
};

type SegmentedRadioGroupProps<T extends string> = {
  ariaLabel: string;
  name: string;
  options: readonly SegmentedRadioOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  onOptionActivate?: (value: T) => void;
  className?: string;
};

/**
 * A controlled, keyboard-accessible segmented radio group.
 * `onOptionActivate` is useful when an option should open a follow-up flow.
 */
export function SegmentedRadioGroup<T extends string>({
  ariaLabel,
  name,
  options,
  value,
  onValueChange,
  onOptionActivate,
  className = "",
}: SegmentedRadioGroupProps<T>) {
  const groupId = useId();
  const activeIndex = Math.max(options.findIndex((option) => option.value === value), 0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.fieldset
      aria-label={ariaLabel}
      className={`segmented-radio-group__shell relative h-16 w-full overflow-hidden rounded-[1.35rem] border border-white/55 bg-[linear-gradient(135deg,rgba(255,255,255,.52),rgba(255,255,255,.24)_48%,rgba(229,215,255,.36))] p-2 text-sm shadow-[0_18px_38px_rgba(91,67,145,.16),inset_0_1px_0_rgba(255,255,255,.72),inset_0_-1px_0_rgba(91,70,145,.14)] backdrop-blur-2xl sm:h-[4.5rem] ${className}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.975, filter: "blur(7px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.62, delay: shouldReduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative grid h-full w-full" role="radiogroup" aria-label={ariaLabel} style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map((option, index) => {
          const optionId = `${groupId}-${option.value}`;
          const isSelected = value === option.value;
          return (
            <motion.label
              key={option.value}
              htmlFor={optionId}
              className={`segmented-radio-group__option relative z-10 min-w-0 text-center ${isSelected ? "is-selected" : ""} ${option.disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.4, delay: shouldReduceMotion ? 0 : 0.34 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => { if (!option.disabled) onOptionActivate?.(option.value); }}
            >
              <input
                id={optionId}
                name={name}
                type="radio"
                value={option.value}
                checked={value === option.value}
                disabled={option.disabled}
                onChange={() => onValueChange(option.value)}
                className="peer sr-only"
              />
              <span aria-hidden="true" className="segmented-radio-group__option-surface" />
              <motion.span
                className={`relative z-[1] flex h-full items-center justify-center rounded-[.95rem] px-5 text-center text-[12px] font-semibold uppercase tracking-[.14em] transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#cbbcff] peer-disabled:cursor-not-allowed peer-disabled:opacity-40 ${isSelected ? "text-white" : "text-[#7254d0]"}`}
                animate={{ scale: isSelected ? 1 : 0.985 }}
                whileHover={option.disabled ? undefined : { scale: isSelected ? 1.015 : 1.01 }}
                whileTap={option.disabled ? undefined : { scale: 0.975 }}
                transition={{ type: "spring", stiffness: 380, damping: 26, mass: 0.65 }}
              >
                {option.label}
              </motion.span>
            </motion.label>
          );
        })}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-0 overflow-hidden rounded-[.95rem] border border-white/55 bg-[linear-gradient(120deg,rgba(176,151,255,.98),rgba(114,84,208,.88)_54%,rgba(82,58,166,.92))] shadow-[inset_0_1px_1px_rgba(255,255,255,.46),inset_0_-2px_4px_rgba(54,35,113,.32),0_8px_18px_rgba(91,67,170,.28)] backdrop-blur-xl"
          style={{ width: `calc(100% / ${options.length})` }}
          initial={shouldReduceMotion ? false : { opacity: 0.6, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1, x: `${activeIndex * 100}%` }}
          transition={{ x: shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 30, mass: 0.65 }, opacity: { duration: 0.24 }, scale: { type: "spring", stiffness: 330, damping: 24, mass: 0.55 } }}
        >
          {!shouldReduceMotion && <span key={`pulse-${value}`} className="segmented-radio-group__indicator-pulse" />}
          {!shouldReduceMotion && <span key={value} className="segmented-radio-group__indicator-sheen" />}
        </motion.span>
      </div>
    </motion.fieldset>
  );
}
