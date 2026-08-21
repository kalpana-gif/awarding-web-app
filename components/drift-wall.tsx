"use client";

import { type CSSProperties, type PointerEvent, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";

export interface DriftWallItem {
  image: string;
  title?: string;
  description?: string;
}

export interface DriftWallProps {
  items?: DriftWallItem[];
  columns?: number;
  tileWidth?: number;
  tileHeight?: number;
  gap?: number;
  radius?: number;
  tilt?: number;
  turn?: number;
  roll?: number;
  perspective?: number;
  depth?: number;
  speed?: number;
  direction?: "up" | "down";
  variance?: number;
  parallax?: number;
  pauseOnHover?: boolean;
  interactive?: boolean;
  lift?: number;
  hoverScale?: number;
  fade?: number;
  dim?: number;
  overlayOpacity?: number;
  grayscale?: boolean;
  overlayColor?: string;
  className?: string;
  style?: CSSProperties;
}

interface ColumnMeta {
  copyHeight: number;
  copies: number;
}

const DEFAULT_ITEMS: DriftWallItem[] = [
  { image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=85", title: "The room before the reveal", description: "A shared pause before the night begins." },
  { image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=85", title: "A night of recognition", description: "Celebrating the people and ideas that move work forward." },
  { image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85", title: "A moment worth sharing", description: "The energy of a room united behind remarkable work." },
  { image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1400&q=85", title: "On the stage", description: "Every achievement has a story behind it." },
  { image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85", title: "The people in the room", description: "A ceremony made memorable by the community in it." },
];

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(" ");

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const columnFactor = (index: number, variance: number) => {
  const pseudo = ((index * 0.6180339887 + 0.35) % 1) * 2 - 1;
  return 1 + variance * pseudo;
};

export default function DriftWall({
  items = DEFAULT_ITEMS,
  columns = 5,
  tileWidth = 200,
  tileHeight = 132,
  gap = 18,
  radius = 14,
  tilt = 16,
  turn = -14,
  roll = 0,
  perspective = 1200,
  depth = 120,
  speed = 42,
  direction = "up",
  variance = 0.45,
  parallax = 0.6,
  pauseOnHover = false,
  interactive = true,
  lift = 64,
  hoverScale = 2.4,
  fade = 0.6,
  dim = 0.55,
  overlayOpacity = 0.42,
  grayscale = false,
  overlayColor = "#060010",
  className = "",
  style,
}: DriftWallProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const offsetsRef = useRef<number[]>([]);
  const velocitiesRef = useRef<number[]>([]);
  const hoveredColRef = useRef(-1);
  const wallHoveredRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const pointerDampedRef = useRef({ x: 0, y: 0 });
  const lastTsRef = useRef<number | null>(null);
  const [containerHeight, setContainerHeight] = useState(600);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = (event: MediaQueryListEvent) => setReduced(event.matches);
    mediaQuery.addEventListener("change", updateReducedMotion);
    return () => mediaQuery.removeEventListener("change", updateReducedMotion);
  }, []);

  const columnItems = useMemo(() => {
    const columnList: DriftWallItem[][] = Array.from({ length: columns }, () => []);
    items.forEach((item, index) => columnList[index % columns].push(item));
    return columnList.map((column) => (column.length ? column : items.slice(0, 1)));
  }, [columns, items]);

  const columnMeta = useMemo<ColumnMeta[]>(() => {
    const unit = tileHeight + gap;
    return columnItems.map((column) => {
      const copyHeight = Math.max(unit, column.length * unit);
      return { copyHeight, copies: Math.max(2, Math.ceil((containerHeight * 1.6) / copyHeight) + 1) };
    });
  }, [columnItems, containerHeight, gap, tileHeight]);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver(([entry]) => setContainerHeight(entry.contentRect.height || 600));
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const baseVelocities = useMemo(() => {
    const directionSign = direction === "up" ? 1 : -1;
    return columnItems.map((_, index) => speed * columnFactor(index, variance) * directionSign * (index % 2 === 0 ? 1 : -1));
  }, [columnItems, direction, speed, variance]);

  useEffect(() => {
    offsetsRef.current = columnMeta.map((meta, index) => meta.copyHeight * ((index * 0.37) % 1));
    velocitiesRef.current = columnItems.map(() => 0);
  }, [columnItems, columnMeta]);

  const applyPlaneTransform = useCallback((pointerX: number, pointerY: number) => {
    if (!planeRef.current) return;
    planeRef.current.style.transform =
      `translate(-50%, -50%) scale(1.18) rotateX(${tilt + pointerY}deg) rotateY(${turn + pointerX}deg) rotateZ(${roll}deg) translateZ(${-depth}px)`;
  }, [depth, roll, tilt, turn]);

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (lastTsRef.current === null) lastTsRef.current = timestamp;
      const deltaTime = Math.min(0.05, Math.max(0, timestamp - lastTsRef.current) / 1000);
      lastTsRef.current = timestamp;

      const maxTilt = parallax * 8;
      const damp = 1 - Math.exp(-deltaTime / 0.12);
      pointerDampedRef.current.x += (pointerRef.current.x * maxTilt - pointerDampedRef.current.x) * damp;
      pointerDampedRef.current.y += (-pointerRef.current.y * maxTilt - pointerDampedRef.current.y) * damp;
      applyPlaneTransform(pointerDampedRef.current.x, pointerDampedRef.current.y);

      for (let column = 0; column < trackRefs.current.length; column += 1) {
        const meta = columnMeta[column];
        const track = trackRefs.current[column];
        if (!meta || !track) continue;

        if (!reduced) {
          const paused = wallHoveredRef.current && pauseOnHover;
          const targetVelocity = baseVelocities[column] * (paused || hoveredColRef.current === column ? 0 : 1);
          const ease = 1 - Math.exp(-deltaTime / (targetVelocity === 0 ? 0.16 : 0.28));
          velocitiesRef.current[column] += (targetVelocity - velocitiesRef.current[column]) * ease;
          const nextOffset = ((offsetsRef.current[column] + velocitiesRef.current[column] * deltaTime) % meta.copyHeight + meta.copyHeight) % meta.copyHeight;
          offsetsRef.current[column] = nextOffset;
        }
        track.style.transform = `translate3d(0, ${-(offsetsRef.current[column] ?? 0)}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
  }, [applyPlaneTransform, baseVelocities, columnMeta, parallax, pauseOnHover, reduced]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") setSelectedIndex((index) => index === null ? null : (index + 1) % items.length);
      if (event.key === "ArrowLeft") setSelectedIndex((index) => index === null ? null : (index - 1 + items.length) % items.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [items.length, selectedIndex]);

  const activate = useCallback((id: string, column: number) => {
    activeIdRef.current = id;
    hoveredColRef.current = column;
    setActiveId(id);
  }, []);

  const release = useCallback(() => {
    activeIdRef.current = null;
    hoveredColRef.current = -1;
    setActiveId(null);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    requestAnimationFrame(() => lastTriggerRef.current?.focus());
  }, []);

  const openLightbox = useCallback((itemIndex: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedIndex(itemIndex);
  }, []);

  const handlePointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (parallax > 0 && !reduced) {
      pointerRef.current = { x: (event.clientX - rect.left) / rect.width - 0.5, y: (event.clientY - rect.top) / rect.height - 0.5 };
    }
    const tile = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-tile-id]") as HTMLElement | null;
    if (!tile || tile.dataset.tileId === activeIdRef.current) return;
    activate(tile.dataset.tileId ?? "", Number(tile.dataset.column));
  }, [activate, parallax, reduced]);

  const maskStyle = "radial-gradient(ellipse 78% 82% at 50% 46%, #000 var(--dw-edge), transparent 100%), linear-gradient(to top, #000 var(--dw-edge), transparent 100%)";
  const cssVars = useMemo(() => ({
    "--dw-tile-w": `${tileWidth}px`,
    "--dw-tile-h": `${tileHeight}px`,
    "--dw-gap": `${gap}px`,
    "--dw-radius": `${radius}px`,
    "--dw-lift": `${lift}px`,
    "--dw-hover-scale": hoverScale,
    "--dw-dim": dim,
    "--dw-overlay-opacity": overlayOpacity,
    "--dw-gray": grayscale ? 1 : 0,
    "--dw-overlay": overlayColor,
    "--dw-edge": `${Math.max(0, (1 - fade) * 100)}%`,
    perspective: `${perspective}px`,
    perspectiveOrigin: "50% 50%",
    WebkitMaskImage: maskStyle,
    maskImage: maskStyle,
    ...style,
  }) as CSSProperties, [dim, fade, gap, grayscale, hoverScale, lift, maskStyle, overlayColor, overlayOpacity, perspective, radius, style, tileHeight, tileWidth]);

  const tileClass = `group/tile relative block h-[calc(var(--dw-tile-h)+var(--dw-gap))] w-full flex-none outline-none [transform-style:preserve-3d] ${interactive ? "cursor-pointer focus:z-20" : "cursor-default"}`;
  const innerClass = "pointer-events-none absolute inset-[calc(var(--dw-gap)/2)] block origin-center overflow-hidden rounded-[var(--dw-radius)] bg-[#0b0b12] opacity-[var(--dw-dim)] [transform:translateZ(0)_scale(1)] transition-[transform,opacity,box-shadow] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-[.is-active]/tile:opacity-100 group-[.is-active]/tile:[transform:translateZ(var(--dw-lift))_scale(var(--dw-hover-scale))] group-[.is-active]/tile:shadow-[0_30px_76px_-18px_rgba(0,0,0,0.78)] group-focus-visible/tile:opacity-100 group-focus-visible/tile:[transform:translateZ(var(--dw-lift))_scale(var(--dw-hover-scale))] group-focus-visible/tile:shadow-[0_30px_76px_-18px_rgba(255,255,255,0.9)]";
  const imageClass = "block h-full w-full select-none object-cover [filter:grayscale(var(--dw-gray))_saturate(0.92)] transition-[filter] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-[.is-active]/tile:[filter:grayscale(0)_saturate(1.05)] group-focus-visible/tile:[filter:grayscale(0)_saturate(1.05)]";
  const overlayClass = "pointer-events-none absolute inset-0 bg-[var(--dw-overlay)] opacity-[var(--dw-overlay-opacity)] transition-opacity duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-[.is-active]/tile:opacity-0 group-focus-visible/tile:opacity-0";

  const renderTile = (item: DriftWallItem, itemIndex: number, id: string, column: number) => {
    const content = (
      <span className={innerClass}>
        <img src={item.image} alt="" loading="eager" decoding="async" draggable={false} className={imageClass} />
        <span className={overlayClass} aria-hidden="true" />
      </span>
    );
    if (!interactive) {
      return <span key={id} className={cx(tileClass, activeId === id && "is-active z-20")} data-tile-id={id} data-column={column}>{content}</span>;
    }

    return <button key={id} type="button" className={cx(tileClass, "border-0 bg-transparent p-0 text-left", activeId === id && "is-active z-20")} data-tile-id={id} data-column={column} aria-label={`Open ${item.title ?? "gallery image"}`} onFocus={() => activate(id, column)} onBlur={release} onClick={(event) => openLightbox(itemIndex, event.currentTarget)}>{content}</button>;
  };

  const selectedItem = selectedIndex === null ? null : items[selectedIndex];

  const lightbox = selectedItem ? (
    <div className="drift-lightbox fixed inset-0 z-[100] flex items-center justify-center bg-[#06060b]/90 p-4 backdrop-blur-md sm:p-8" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeLightbox(); }}>
      <section className="relative flex h-[min(86vh,42rem)] w-full max-w-4xl flex-col overflow-hidden border border-white/15 bg-[#11121a] shadow-[0_30px_100px_rgba(0,0,0,0.62)] sm:h-[min(78vh,42rem)]" role="dialog" aria-modal="true" aria-label={selectedItem.title ?? "Award ceremony photograph"}>
        <div className="relative min-h-0 flex-1 bg-black">
          <img src={selectedItem.image} alt={selectedItem.title ?? "Award ceremony photograph"} className="h-full w-full object-contain" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent" />
          <button ref={closeButtonRef} type="button" onClick={closeLightbox} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white transition hover:border-citron hover:bg-citron hover:text-ink focus-visible:outline-citron" aria-label="Close image viewer">
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          </button>
          <button type="button" onClick={() => setSelectedIndex((index) => index === null ? null : (index - 1 + items.length) % items.length)} className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white transition hover:border-citron hover:bg-citron hover:text-ink focus-visible:outline-citron" aria-label="Previous image">
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true"><path d="m12.5 4.5-5.5 5.5 5.5 5.5M16.5 10h-9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" onClick={() => setSelectedIndex((index) => index === null ? null : (index + 1) % items.length)} className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white transition hover:border-citron hover:bg-citron hover:text-ink focus-visible:outline-citron" aria-label="Next image">
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true"><path d="m7.5 4.5 5.5 5.5-5.5 5.5M3.5 10h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <div className="flex items-end justify-between gap-6 border-t border-white/10 px-5 py-4 text-paper sm:px-7 sm:py-5">
          <div><p className="eyebrow text-citron">Ceremony moments / {String((selectedIndex ?? 0) + 1).padStart(2, "0")}</p><h2 className="display mt-2 text-2xl leading-none sm:text-3xl">{selectedItem.title}</h2>{selectedItem.description && <p className="mt-2 max-w-xl text-sm leading-6 text-paper/65">{selectedItem.description}</p>}</div>
          <p className="hidden text-right text-[10px] font-bold uppercase tracking-[.14em] text-paper/45 sm:block">Esc to close<br />← → to browse</p>
        </div>
      </section>
    </div>
  ) : null;

  return (
    <motion.div
      ref={containerRef}
      className={cx("relative h-full w-full overflow-hidden will-change-[transform,opacity,clip-path,filter]", className)}
      style={cssVars}
      initial={reduced ? false : { opacity: 0, y: 30, scale: 0.975, filter: "blur(10px)", clipPath: "inset(8% 1% 10% 1% round 1.25rem)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)", clipPath: "inset(0% 0% 0% 0% round 0rem)" }}
      transition={{ duration: reduced ? 0 : 0.95, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => { wallHoveredRef.current = true; }}
      onPointerLeave={() => { wallHoveredRef.current = false; pointerRef.current = { x: 0, y: 0 }; release(); }}
      role="group"
      aria-label="Explore the awards platform"
    >
      {!reduced && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-[-20%] left-0 z-20 w-[28%] -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent mix-blend-screen" initial={{ opacity: 0, x: "-160%" }} animate={{ opacity: [0, 0.7, 0], x: "460%" }} transition={{ duration: 1.3, delay: 0.22, ease: [0.22, 1, 0.36, 1] }} />}
      <div ref={planeRef} className="absolute left-1/2 top-1/2 flex cursor-pointer flex-row [transform-origin:50%_50%] [transform-style:preserve-3d] will-change-transform">
        {columnItems.map((columnItems, columnIndex) => {
          const copies = Array.from({ length: columnMeta[columnIndex].copies });
          return <motion.div key={`column-${columnIndex}`} className="relative w-[calc(var(--dw-tile-w)+var(--dw-gap))] [transform-style:preserve-3d]" initial={reduced ? false : { opacity: 0, y: 46 + columnIndex * 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: reduced ? 0 : 0.82, delay: reduced ? 0 : 0.12 + columnIndex * 0.09, ease: [0.22, 1, 0.36, 1] }}><div className="flex flex-col [transform-style:preserve-3d] will-change-transform" ref={(element) => { trackRefs.current[columnIndex] = element; }}>{copies.map((_, copyIndex) => columnItems.map((item, itemIndex) => renderTile(item, items.indexOf(item), `${columnIndex}-${copyIndex}-${itemIndex}`, columnIndex)))}</div></motion.div>;
        })}
      </div>
      {typeof document !== "undefined" && lightbox && createPortal(lightbox, document.body)}
    </motion.div>
  );
}
