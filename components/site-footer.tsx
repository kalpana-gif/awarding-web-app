import Link from "next/link";
import { ArrowUpRight, Mark } from "./icons";

const footerLinks = [
  ["Explore", ["About", "/about"], ["Categories", "/categories"], ["How judging works", "/judging"], ["Eligibility", "/eligibility"]],
  ["Information", ["The event", "/event"], ["Frequently asked questions", "/faq"], ["Contact", "/contact"], ["Feedback & appeals", "/feedback"]],
  ["Policies", ["Terms", "/terms"], ["Privacy", "/privacy"], ["Cookies", "/cookies"], ["Accessibility", "/accessibility"]],
] as const;

export function SiteFooter({ wide = false }: { wide?: boolean }) {
  return (
    <footer className="bg-ink text-paper">
      <div className={`mx-auto ${wide ? "max-w-[1800px]" : "max-w-[1440px]"} px-5 sm:px-8 lg:px-12`}>
        <section className="grid gap-8 border-b rule-dark py-14 lg:grid-cols-[1.25fr_.75fr] lg:py-20">
          <div>
            <p className="eyebrow text-citron">Private preview</p>
            <h2 className="display mt-5 max-w-2xl text-5xl leading-[.92] sm:text-6xl">A thoughtful programme begins with clear information.</h2>
          </div>
          <div className="flex items-end lg:justify-end">
            <Link href="/contact" className="link-arrow inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[.12em]">Get in touch <ArrowUpRight className="h-5 w-5 text-citron" /></Link>
          </div>
        </section>
        <div className="grid gap-10 py-12 md:grid-cols-[1.35fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-3"><Mark /><span className="text-[11px] font-bold uppercase leading-[.95] tracking-[.17em]">Awards<br />Platform</span></div>
            <p className="mt-6 max-w-xs text-sm leading-6 text-paper/65">A design preview for an awards platform. Programme and event details will be published only when approved.</p>
          </div>
          {footerLinks.map(([heading, ...links]) => <div key={heading}><p className="eyebrow text-paper/45">{heading}</p><ul className="mt-5 grid gap-3">{links.map(([label, href]) => <li key={href}><Link className="text-sm text-paper/78 hover:text-citron" href={href}>{label}</Link></li>)}</ul></div>)}
        </div>
        <div className="flex flex-col gap-3 border-t rule-dark py-5 text-[11px] font-bold uppercase tracking-[.08em] text-paper/45 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Awards Platform — private preview</span><span>Accessibility-first by design</span>
        </div>
      </div>
    </footer>
  );
}
