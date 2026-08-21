import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "./icons";

export function Notice() {
  return <div className="notice border-b border-violet/30 bg-[#14131a] px-5 py-2 text-center text-[10px] font-bold uppercase tracking-[.13em] text-paper sm:px-8"><span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-live align-middle shadow-[0_0_10px_#00F5D4]" />Private design preview <span className="hidden text-paper/55 sm:inline">— programme information is awaiting approval</span></div>;
}

export function SectionLabel({ number, children, light = false }: { number: string; children: React.ReactNode; light?: boolean }) {
  return <div className={`flex items-center gap-3 ${light ? "text-paper/60" : "text-ink/55"}`}><span className="font-mono text-[10px]">{number}</span><span className="h-px w-8 bg-current" /><span className="eyebrow">{children}</span></div>;
}

export function TextLink({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return <Link href={href} className={`link-arrow inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.12em] ${dark ? "text-paper" : "text-ink"}`}>{children}<ArrowRight className="h-4 w-4 text-citron" /></Link>;
}

export function CircleLink({ href, label, subtle = false }: { href: string; label: string; subtle?: boolean }) {
  return <Link href={href} className={`group flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${subtle ? "border-ink/20 hover:border-ink hover:bg-ink hover:text-paper" : "border-paper/45 hover:border-citron hover:bg-citron hover:text-ink"}`} aria-label={label}><ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>;
}
