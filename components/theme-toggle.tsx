"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem("awards-platform-theme", theme);
  } catch {
    // A private browsing setting can block storage; the in-session theme still works.
  }
}

export function ThemeToggle({ inverse = false }: { inverse?: boolean }) {
  const [theme, setTheme] = useState<Theme>("light");
  const isDark = theme === "dark";

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    setTheme(current === "dark" ? "dark" : "light");
  }, []);

  const updateTheme = (nextTheme: Theme) => {
    setTheme(nextTheme);
    applyTheme(nextTheme);
  };

  const focusTone = inverse ? "peer-focus-visible:outline-paper/80" : "peer-focus-visible:outline-ink/60";
  const surface = isDark
    ? "border-[#66598c]/60 bg-[radial-gradient(circle_at_36%_24%,#484060_0%,#272232_54%,#17131f_100%)] text-[#ffe6a0] shadow-[0_11px_20px_-7px_rgba(0,0,0,0.92),inset_0_-3px_5px_-1px_rgba(0,0,0,0.66),0_-7px_13px_-2px_rgba(176,155,255,0.14),inset_0_3px_4px_-1px_rgba(255,255,255,0.18),inset_0_0_5px_1px_rgba(173,151,255,0.16)]"
    : "border-white/90 bg-[#eaeaea] text-[#332644] shadow-[0_11px_20px_-7px_rgba(0,0,0,0.46),inset_0_-3px_4px_-1px_rgba(0,0,0,0.16),0_-7px_12px_-1px_rgba(255,255,255,0.66),inset_0_3px_4px_-1px_rgba(255,255,255,0.45),inset_0_0_5px_1px_rgba(255,255,255,0.82)]";

  return (
    <label className="relative inline-grid h-12 w-12 cursor-pointer place-items-center rounded-full" title={`Switch to ${isDark ? "light" : "dark"} theme`}>
      <input
        type="checkbox"
        checked={isDark}
        onChange={(event) => updateTheme(event.target.checked ? "dark" : "light")}
        className="peer absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      />
      <span aria-hidden="true" className={`pointer-events-none absolute -inset-1 rounded-full outline outline-2 outline-transparent outline-offset-2 ${focusTone}`} />
      <span aria-hidden="true" className={`absolute inset-[7px] rounded-full border transition-[background-color,border-color,box-shadow,filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] peer-active:blur-[0.25px] ${surface}`} />
      <span aria-hidden="true" className={`relative z-10 grid h-7 w-7 place-items-center transition-[color,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${isDark ? "rotate-0" : "rotate-90"}`}>
        <SunIcon className={`absolute h-[19px] w-[19px] transition-all duration-300 ${isDark ? "scale-0 opacity-0" : "scale-100 opacity-100"}`} />
        <MoonIcon className={`absolute h-[19px] w-[19px] transition-all duration-300 ${isDark ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
      </span>
      <span className="sr-only">Current theme: {theme}</span>
    </label>
  );
}

function SunIcon({ className }: { className: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true"><circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.7" /><path d="M12 2v2.5M12 19.5V22M22 12h-2.5M4.5 12H2M19.07 4.93l-1.77 1.77M6.7 17.3l-1.77 1.77M19.07 19.07 17.3 17.3M6.7 6.7 4.93 4.93" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>;
}

function MoonIcon({ className }: { className: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true"><path d="M20.2 15.05A8.6 8.6 0 0 1 8.95 3.8 8.6 8.6 0 1 0 20.2 15.05Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
