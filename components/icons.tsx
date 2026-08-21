import type { ReactNode } from "react";

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 16 16 4M7 4h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 10h13M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Mark() {
  return (
    <svg viewBox="0 0 44 44" className="h-9 w-9" aria-hidden="true">
      <path d="M22 2 39.3 12v20L22 42 4.7 32V12L22 2Z" fill="currentColor" />
      <path d="m22 10 9.5 5.5v11L22 32l-9.5-5.5v-11L22 10Z" fill="#F3C623" />
    </svg>
  );
}

export function CircledArrow({ children }: { children?: ReactNode }) {
  return <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current">{children ?? <ArrowUpRight className="h-4 w-4" />}</span>;
}
