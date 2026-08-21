"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CeremonyNav } from "./ceremony-nav";
import GlassSurface from "./GlassSurface";
import { Mark } from "./icons";
import { PageEdgeBlur } from "./page-edge-blur";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/categories", label: "Categories" },
  { href: "/judging", label: "Judging" },
  { href: "/event", label: "The event" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader({ inverse = false, showTopBlur = false, wide = false }: { inverse?: boolean; showTopBlur?: boolean; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const tone = inverse ? "text-paper" : "text-ink";
  const isCurrentPage = (href: string) => href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  const activeNavigationIndex = navigation.findIndex((item) => isCurrentPage(item.href));
  const isApplicationPage = pathname === "/apply" || pathname.startsWith("/apply/");
  const contentWidth = wide ? "max-w-[1800px]" : "max-w-[1440px]";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <div className="site-chrome fixed inset-x-0 top-0 z-50">
      {showTopBlur && <PageEdgeBlur />}
      <header className={`site-header relative z-20 ${tone}`}>
        <GlassSurface
          width="calc(100% - 2rem)"
          height="auto"
          borderRadius={19}
          borderWidth={0.035}
          brightness={12}
          opacity={0.58}
          blur={18}
          displace={0.48}
          backgroundOpacity={0.12}
          saturation={1.22}
          distortionScale={-14}
          redOffset={0}
          greenOffset={0}
          blueOffset={0}
          mixBlendMode="normal"
          className={`awards-header-surface mx-auto ${wide ? "max-w-[1800px]" : "max-w-[1440px]"}`}
        >
          <div className="header-island relative w-full">
            <a href="#main" className="absolute left-4 top-3 -translate-y-24 bg-citron px-4 py-2 text-sm text-ink focus:translate-y-0">Skip to content</a>
            <div className={`header-inner mx-auto flex ${contentWidth} items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12`}>
              <Link href="/" className="brand-lockup group flex flex-none items-center gap-3" aria-label="Awards Platform home">
                <span className="brand-mark"><Mark /></span>
                <span className="brand-name text-[11px] font-bold uppercase leading-[.95] tracking-[.17em]">Awards<br />Platform</span>
              </Link>
              <CeremonyNav items={navigation} activeIndex={activeNavigationIndex} className="hidden lg:inline-flex" />
              <div className="flex flex-none items-center gap-3">
                <ThemeToggle inverse={inverse} />
                <button type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className={`header-menu-button flex h-11 items-center justify-center gap-2 px-3.5 lg:hidden ${open ? "is-open" : ""}`}>
                  <span className="sr-only">{open ? "Close" : "Open"} menu</span>
                  <span className="header-menu-label hidden text-[10px] font-bold uppercase tracking-[.12em] sm:inline">{open ? "Close" : "Menu"}</span>
                  <span className="header-menu-icon" aria-hidden="true"><span className={`block h-px w-4 bg-current transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} /><span className={`block h-px w-4 bg-current transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} /></span>
                </button>
              </div>
            </div>
          </div>
        </GlassSurface>
        {open && (
          <nav id="mobile-navigation" className={`header-mobile-menu absolute inset-x-0 top-full border-y ${inverse ? "border-paper/20 bg-ink" : "border-ink/15 bg-paper"} px-5 py-5 sm:px-8 lg:hidden`} aria-label="Mobile navigation">
            <div className={`mx-auto ${contentWidth}`}>
              <p className="eyebrow mb-3 text-current/50">Explore the platform</p>
              <div className="grid gap-0">
                {navigation.map((item, index) => <Link onClick={() => setOpen(false)} key={item.href} href={item.href} aria-current={isCurrentPage(item.href) ? "page" : undefined} className={`mobile-nav-link group border-b border-current/15 py-3.5 ${isCurrentPage(item.href) ? "is-current" : ""}`}><span className="font-mono text-[10px] opacity-50">0{index + 1}</span><span className="text-lg font-bold">{item.label}</span><span className="mobile-nav-arrow" aria-hidden="true">↗</span></Link>)}
              </div>
              <Link onClick={() => setOpen(false)} href="/apply" aria-current={isApplicationPage ? "page" : undefined} className={`mobile-application mt-5 flex items-center justify-between ${isApplicationPage ? "is-current" : ""}`}><span><span className="eyebrow block opacity-60">For entrants</span><span className="mt-1 block text-base font-bold">Application guide</span></span><span className="text-lg" aria-hidden="true">↗</span></Link>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}
