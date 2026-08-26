"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";

export interface CeremonyNavItem {
  label: string;
  href: string;
}

interface CeremonyNavProps {
  items: CeremonyNavItem[];
  activeIndex: number;
  className?: string;
  ariaLabel?: string;
}

type IndicatorPosition = { left: number; width: number };

export function CeremonyNav({
  items,
  activeIndex,
  className = "",
  ariaLabel = "Primary navigation",
}: CeremonyNavProps) {
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState(activeIndex);
  const [indicatorPosition, setIndicatorPosition] = useState<IndicatorPosition | null>(null);
  const linksRef = useRef<Array<HTMLAnchorElement | null>>([]);
  const navigationTimer = useRef<number | null>(null);
  const navItemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedIndex(activeIndex);
  }, [activeIndex]);

  useEffect(() => {
    const updatePillPosition = () => {
      const container = navItemsRef.current;
      const selectedLink = selectedIndex >= 0 ? linksRef.current[selectedIndex] : null;
      if (!container || !selectedLink) {
        setIndicatorPosition(null);
        return;
      }

      const containerBounds = container.getBoundingClientRect();
      const linkBounds = selectedLink.getBoundingClientRect();
      setIndicatorPosition({ left: linkBounds.left - containerBounds.left, width: linkBounds.width });
    };

    updatePillPosition();
    const observer = new ResizeObserver(updatePillPosition);
    if (navItemsRef.current) observer.observe(navItemsRef.current);
    window.addEventListener("resize", updatePillPosition);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePillPosition);
    };
  }, [items, selectedIndex]);

  useEffect(() => () => {
    if (navigationTimer.current) window.clearTimeout(navigationTimer.current);
  }, []);

  const selectLink = (event: MouseEvent<HTMLAnchorElement>, index: number, href: string) => {
    setSelectedIndex(index);

    if (index === activeIndex || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (navigationTimer.current) window.clearTimeout(navigationTimer.current);
    navigationTimer.current = window.setTimeout(() => router.push(href), 280);
  };

  return (
    <nav className={`ceremony-nav inline-flex w-fit min-w-0 flex-none items-center overflow-hidden rounded-[.9rem] border border-white/30 bg-white/15 p-1 shadow-[0_10px_24px_rgba(60,42,90,0.13),inset_0_1px_0_rgba(255,255,255,0.52)] backdrop-blur-xl ${className}`} aria-label={ariaLabel}>
      <div ref={navItemsRef} className="relative flex items-center gap-1">
        {indicatorPosition && <span key={selectedIndex} aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-0 animate-nav-liquid rounded-[.72rem] border border-white/80 bg-white/95 shadow-[0_2px_8px_rgba(48,31,70,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] transition-[transform,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ width: indicatorPosition.width, transform: `translateX(${indicatorPosition.left}px)` }} />}
        {items.map((item, index) => {
          const isSelected = selectedIndex === index;
          return (
            <Link
              key={item.href}
              href={item.href}
              ref={(element) => { linksRef.current[index] = element; }}
              aria-current={activeIndex === index ? "page" : undefined}
              onClick={(event) => selectLink(event, index, item.href)}
              className={`relative z-10 inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-[.72rem] px-7 py-2.5 text-[11px] font-bold uppercase tracking-[.1em] outline-none transition-[color,background-color,transform] duration-200 focus-visible:ring-2 focus-visible:ring-citron focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${isSelected ? "text-[#211707]" : "text-current/80 hover:-translate-y-px hover:bg-white/40 hover:text-current"}`}
            >
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
