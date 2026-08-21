"use client";

import Link from "next/link";
import { type KeyboardEvent, type MouseEvent, useCallback, useEffect, useRef, useState } from "react";

interface GooeyNavItem {
  label: string;
  href: string;
}

export interface GooeyNavProps {
  items: GooeyNavItem[];
  activeIndex?: number;
  animationTime?: number;
  particleCount?: number;
  particleDistances?: [number, number];
  particleR?: number;
  timeVariance?: number;
  colors?: number[];
  initialActiveIndex?: number;
  className?: string;
}

const GooeyNav = ({
  items,
  activeIndex: activeIndexProp,
  animationTime = 520,
  particleCount = 12,
  particleDistances = [54, 8],
  particleR = 84,
  timeVariance = 180,
  colors = [1, 2, 1, 3, 1, 4],
  initialActiveIndex = 0,
  className = "",
}: GooeyNavProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const filterRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const timeoutIdsRef = useRef<number[]>([]);
  const [uncontrolledActiveIndex, setUncontrolledActiveIndex] = useState(initialActiveIndex);
  const activeIndex = activeIndexProp ?? uncontrolledActiveIndex;

  const noise = (amount = 1) => amount / 2 - Math.random() * amount;

  const getXY = useCallback((distance: number, pointIndex: number, totalPoints: number): [number, number] => {
    const angle = ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);
    return [distance * Math.cos(angle), distance * Math.sin(angle)];
  }, []);

  const clearParticles = useCallback(() => {
    timeoutIdsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    timeoutIdsRef.current = [];
    filterRef.current?.querySelectorAll(".gooey-nav__particle").forEach((particle) => particle.remove());
  }, []);

  const updateEffectPosition = useCallback((element: HTMLElement) => {
    if (!containerRef.current || !filterRef.current || !textRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const position = element.getBoundingClientRect();
    const styles = {
      left: `${position.x - containerRect.x}px`,
      top: `${position.y - containerRect.y}px`,
      width: `${position.width}px`,
      height: `${position.height}px`,
    };

    Object.assign(filterRef.current.style, styles);
    Object.assign(textRef.current.style, styles);
    textRef.current.textContent = element.textContent;
  }, []);

  const makeParticles = useCallback((element: HTMLElement) => {
    const bubbleTime = animationTime * 2 + timeVariance;
    element.style.setProperty("--time", `${bubbleTime}ms`);

    for (let index = 0; index < particleCount; index += 1) {
      const time = animationTime * 2 + noise(timeVariance * 2);
      const rotation = noise(particleR / 10);
      const start = getXY(particleDistances[0], particleCount - index, particleCount);
      const end = getXY(particleDistances[1] + noise(7), particleCount - index, particleCount);
      const particle = document.createElement("span");
      const point = document.createElement("span");

      particle.classList.add("gooey-nav__particle");
      point.classList.add("gooey-nav__point");
      particle.style.setProperty("--start-x", `${start[0]}px`);
      particle.style.setProperty("--start-y", `${start[1]}px`);
      particle.style.setProperty("--end-x", `${end[0]}px`);
      particle.style.setProperty("--end-y", `${end[1]}px`);
      particle.style.setProperty("--time", `${time}ms`);
      particle.style.setProperty("--scale", `${1 + noise(0.2)}`);
      particle.style.setProperty("--color", `var(--gooey-color-${colors[Math.floor(Math.random() * colors.length)]}, #f3c623)`);
      particle.style.setProperty("--rotate", `${rotation > 0 ? (rotation + particleR / 20) * 10 : (rotation - particleR / 20) * 10}deg`);
      particle.appendChild(point);

      const createTimeout = window.setTimeout(() => {
        element.appendChild(particle);
        requestAnimationFrame(() => element.classList.add("is-active"));
      }, 24);
      const removeTimeout = window.setTimeout(() => particle.remove(), time + 36);
      timeoutIdsRef.current.push(createTimeout, removeTimeout);
    }
  }, [animationTime, colors, getXY, particleCount, particleDistances, particleR, timeVariance]);

  const activate = useCallback((element: HTMLElement, index: number) => {
    if (activeIndex === index) return;

    if (activeIndexProp === undefined) setUncontrolledActiveIndex(index);
    updateEffectPosition(element);
    clearParticles();
    filterRef.current?.classList.remove("is-active");
    textRef.current?.classList.remove("is-active");

    if (textRef.current) {
      void textRef.current.offsetWidth;
      textRef.current.classList.add("is-active");
    }

    if (filterRef.current) makeParticles(filterRef.current);
  }, [activeIndex, activeIndexProp, clearParticles, makeParticles, updateEffectPosition]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, index: number) => activate(event.currentTarget, index);

  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (event.key !== " ") return;
    event.preventDefault();
    activate(event.currentTarget, index);
  };

  useEffect(() => {
    const activeLink = navRef.current?.querySelectorAll("a")[activeIndex] as HTMLAnchorElement | undefined;
    if (!activeLink) return;

    updateEffectPosition(activeLink);
    filterRef.current?.classList.add("is-active");
    textRef.current?.classList.add("is-active");

    const resizeObserver = new ResizeObserver(() => updateEffectPosition(activeLink));
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [activeIndex, updateEffectPosition]);

  useEffect(() => () => clearParticles(), [clearParticles]);

  return (
    <div className={`gooey-nav relative ${className}`} ref={containerRef}>
      <style>{`
        .gooey-nav {
          --gooey-text: #f7f8fc;
          --gooey-active-text: #0b0c10;
          --gooey-active: linear-gradient(120deg, #fff2a8 0%, #f3c623 42%, #e5b869 100%);
          --gooey-color-1: #f3c623;
          --gooey-color-2: #fff1a6;
          --gooey-color-3: #e5b869;
          --gooey-color-4: #9383f2;
        }
        .gooey-nav__effect {
          position: absolute;
          z-index: 1;
          display: grid;
          place-items: center;
          pointer-events: none;
          opacity: 1;
        }
        .gooey-nav__effect--text {
          color: var(--gooey-text);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: .04em;
          transition: color .3s ease;
        }
        .gooey-nav__effect--text.is-active { color: var(--gooey-active-text); }
        .gooey-nav__effect--filter { filter: blur(8px) contrast(100) blur(0); mix-blend-mode: screen; }
        .gooey-nav__effect--filter::before {
          position: absolute;
          z-index: -2;
          inset: -64px;
          background: #08090e;
          content: "";
        }
        .gooey-nav__effect--filter::after {
          position: absolute;
          z-index: -1;
          inset: 0;
          border-radius: 9999px;
          background: var(--gooey-active);
          content: "";
          opacity: 0;
          transform: scale(.72);
        }
        .gooey-nav__effect--filter.is-active::after { animation: gooey-nav-pill .34s cubic-bezier(.22, 1, .36, 1) both; }
        @keyframes gooey-nav-pill { to { opacity: 1; transform: scale(1); } }
        .gooey-nav__particle, .gooey-nav__point {
          display: block;
          width: 16px;
          height: 16px;
          border-radius: 9999px;
          opacity: 0;
          transform-origin: center;
        }
        .gooey-nav__particle {
          position: absolute;
          top: calc(50% - 8px);
          left: calc(50% - 8px);
          animation: gooey-nav-particle var(--time) ease 1 -260ms;
        }
        .gooey-nav__point {
          background: var(--color);
          box-shadow: 0 0 13px color-mix(in srgb, var(--color) 70%, transparent);
          animation: gooey-nav-point var(--time) ease 1 -260ms;
        }
        @keyframes gooey-nav-particle {
          0% { opacity: 1; transform: rotate(0deg) translate(var(--start-x), var(--start-y)); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
          70% { opacity: 1; transform: rotate(calc(var(--rotate) * .5)) translate(calc(var(--end-x) * 1.2), calc(var(--end-y) * 1.2)); animation-timing-function: ease; }
          85% { opacity: 1; transform: rotate(calc(var(--rotate) * .66)) translate(var(--end-x), var(--end-y)); }
          100% { opacity: 0; transform: rotate(calc(var(--rotate) * 1.2)) translate(calc(var(--end-x) * .5), calc(var(--end-y) * .5)); }
        }
        @keyframes gooey-nav-point {
          0% { opacity: 0; transform: scale(0); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
          30% { opacity: 1; transform: scale(calc(var(--scale) * .35)); }
          65%, 85% { opacity: 1; transform: scale(var(--scale)); }
          100% { opacity: 0; transform: scale(0); }
        }
        .gooey-nav__item.is-active { color: var(--gooey-active-text); text-shadow: none; }
        @media (prefers-reduced-motion: reduce) {
          .gooey-nav__effect--filter.is-active::after, .gooey-nav__particle, .gooey-nav__point { animation-duration: .01ms; }
        }
      `}</style>
      <nav aria-label="Primary navigation" className="relative flex" style={{ transform: "translate3d(0, 0, .01px)" }}>
        <ul ref={navRef} className="relative z-[3] m-0 flex list-none items-center gap-0 p-0" style={{ color: "var(--gooey-text)", textShadow: "0 1px 1px rgba(0, 0, 0, .32)" }}>
          {items.map((item, index) => (
            <li key={item.href} className={`gooey-nav__item relative cursor-pointer rounded-full transition-colors duration-300 ${activeIndex === index ? "is-active" : ""}`}>
              <Link href={item.href} onClick={(event) => handleClick(event, index)} onKeyDown={(event) => handleKeyDown(event, index)} aria-current={activeIndex === index ? "page" : undefined} className="inline-block rounded-full px-3 py-2 text-[12px] font-bold tracking-[.04em] outline-none focus-visible:ring-2 focus-visible:ring-citron focus-visible:ring-offset-2 focus-visible:ring-offset-ink">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <span className="gooey-nav__effect gooey-nav__effect--filter" ref={filterRef} />
      <span className="gooey-nav__effect gooey-nav__effect--text" ref={textRef} />
    </div>
  );
};

export default GooeyNav;
