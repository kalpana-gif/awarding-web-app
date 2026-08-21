import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import DriftWall from "@/components/drift-wall";
import { CircleLink, SectionLabel, TextLink } from "@/components/ui";
import { ArrowUpRight } from "@/components/icons";

const principles = [
  ["01", "Deliberate by design", "A clear, editorial-led structure makes important information easy to find."],
  ["02", "Fair by framework", "Eligibility, evidence and review criteria are designed to be visible before entry."],
  ["03", "Considered in every detail", "Accessible interactions and honest states establish trust from the first visit."],
];

const driftWallItems = [
  { image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=85", title: "A speech that lands", description: "A remarkable idea, shared with a room ready to listen." },
  { image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=85", title: "The room before the reveal", description: "A considered setting for an evening of recognition." },
  { image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85", title: "Every seat has a story", description: "Peers, partners and supporters gathered for the moment." },
  { image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=85", title: "At the microphone", description: "The pause before an acceptance speech begins." },
  { image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1400&q=85", title: "A room full of possibility", description: "The energy that builds when the ceremony comes together." },
  { image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1400&q=85", title: "Before the curtain rises", description: "Conversations, connection and a toast to the work ahead." },
  { image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=85", title: "The gala table", description: "Recognition is better when it is shared." },
  { image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85", title: "The big reveal", description: "A winner's moment, met with a burst of celebration." },
  { image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85", title: "A standing ovation", description: "The room comes alive for work worth celebrating." },
  { image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1400&q=85", title: "Applause in the air", description: "The collective energy of a ceremony at its peak." },
  { image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=85", title: "A celebration shared", description: "A night remembered for the people who made it happen." },
];

export default function Home() {
  return (
    <div className="theme-awards ambient-violet overflow-hidden">
      <SiteHeader inverse />
      <div className="ceremony-hero relative bg-ink text-paper">
        <div className="hero-aurora hero-aurora--one" aria-hidden="true" />
        <div className="hero-aurora hero-aurora--two" aria-hidden="true" />
        <main id="main">
          <section className="grain hero-stage relative mx-auto grid min-h-[620px] max-w-[1440px] overflow-hidden px-5 pb-10 pt-14 sm:px-8 lg:min-h-[710px] lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-12 lg:pt-16">
            <div className="hero-copy relative z-10 flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3 text-citron"><span className="hero-pulse h-2 w-2 rounded-full bg-citron" /><p className="eyebrow">Awards Platform / Private preview</p></div>
                <h1 className="display mt-8 max-w-2xl text-[clamp(4.25rem,6.1vw,7.2rem)] leading-[.84]">A stage for <em className="gold-gradient block font-normal">remarkable</em> work.</h1>
                <p className="mt-9 max-w-md text-base leading-7 text-paper/72 sm:text-lg">A private design preview for a future awards programme. Exact event details will appear here when they have been approved.</p>
              </div>
              <div className="mt-10">
                <div className="flex flex-wrap gap-3">
                  <Link href="/about" className="ceremony-primary inline-flex items-center gap-3 bg-citron px-5 py-3.5 text-[11px] font-bold uppercase tracking-[.11em] text-ink hover:bg-paper">Explore the platform <ArrowUpRight className="h-4 w-4" /></Link>
                  <Link href="/apply" className="inline-flex items-center gap-3 border border-paper/35 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[.11em] transition-colors hover:border-paper hover:bg-paper/10">Entry guide</Link>
                </div>
                <div className="glass-panel hero-status mt-9 grid gap-4 p-5 text-sm sm:grid-cols-3">
                  <div><p className="eyebrow text-paper/45">Programme status</p><p className="mt-2 font-medium">In development</p></div>
                  <div><p className="eyebrow text-paper/45">Event details</p><p className="mt-2 font-medium">To be confirmed</p></div>
                  <div><p className="eyebrow text-paper/45">Entry window</p><p className="mt-2 font-medium">Not yet announced</p></div>
                </div>
              </div>
            </div>
            <div className="hero-visual relative mt-12 h-[410px] overflow-hidden sm:h-[500px] lg:col-span-7 lg:mt-0 lg:h-auto lg:min-h-[610px]">
              <DriftWall items={driftWallItems} columns={5} tileWidth={156} tileHeight={104} gap={14} tilt={14} turn={-11} perspective={1200} depth={100} speed={18} direction="up" variance={0.35} parallax={0.32} lift={40} fade={0.62} dim={0.62} overlayColor="#060010" radius={12} />
              <div className="hero-visual-topline pointer-events-none absolute left-6 right-6 top-6 z-[2] flex items-center justify-between text-paper/75"><span className="eyebrow">The ceremony, in motion</span><span className="h-2 w-2 rounded-full bg-citron shadow-[0_0_16px_rgba(243,198,35,.9)]" /></div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/25 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink/75 to-transparent" />
              <div className="hero-visual-caption pointer-events-none absolute bottom-7 left-7 flex items-center gap-3 text-paper/75"><span className="h-px w-8 bg-citron" /><span className="eyebrow">Ceremony moments / Select an image to view</span></div>
            </div>
          </section>
        </main>
      </div>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.4fr] lg:gap-24"><SectionLabel number="01">A more considered awards experience</SectionLabel><div><p className="display max-w-4xl text-4xl leading-[.95] sm:text-5xl">Built around the information people need—before they decide to take part.</p><p className="mt-7 max-w-xl text-base leading-7 text-ink/65">This interface puts the programme, process and practical next steps in plain view. It uses only preview-safe content until the programme team approves its facts, identity and editorial materials.</p></div></div>
        <div className="mt-16 border-t rule lg:mt-24"><div className="grid lg:grid-cols-3">{principles.map(([number, title, description]) => <article key={number} className="group border-b rule py-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"><p className="font-mono text-[11px] text-ink/45">{number}</p><h2 className="display mt-12 text-3xl leading-none">{title}</h2><p className="mt-4 max-w-sm text-sm leading-6 text-ink/65">{description}</p><div className="mt-7"><CircleLink href="/about" label={`Read about ${title}`} subtle /></div></article>)}</div></div>
      </section>

      <section className="bg-[#e6e0d4] py-20 lg:py-28"><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><div className="grid gap-10 lg:grid-cols-[.8fr_1.4fr]"><SectionLabel number="02">Programme architecture</SectionLabel><div><p className="display max-w-3xl text-4xl leading-[.95] sm:text-5xl">A flexible framework for individual and corporate recognition.</p><p className="mt-6 max-w-xl text-base leading-7 text-ink/65">Category titles, eligibility, evidence requirements and entry windows will be managed as approved programme data—not hard-coded page content.</p></div></div><div className="mt-14 grid gap-4 md:grid-cols-2"><article className="relative min-h-[270px] overflow-hidden bg-ink p-7 text-paper sm:p-9"><p className="eyebrow text-citron">01 / Individual</p><h2 className="display mt-16 max-w-xs text-4xl leading-[.9]">For work led by an individual.</h2><div className="absolute bottom-7 right-7"><CircleLink href="/categories" label="Explore individual category framework" /></div></article><article className="relative min-h-[270px] overflow-hidden border border-ink/20 bg-paper p-7 sm:p-9"><p className="eyebrow text-ink/45">02 / Corporate</p><h2 className="display mt-16 max-w-xs text-4xl leading-[.9]">For impact created together.</h2><div className="absolute bottom-7 right-7"><CircleLink href="/categories" label="Explore corporate category framework" subtle /></div></article></div></div></section>

      <section className="bg-ink py-20 text-paper lg:py-28"><div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.4fr] lg:px-12"><SectionLabel number="03" light>Trust is built in the process</SectionLabel><div><p className="display max-w-3xl text-5xl leading-[.9] sm:text-6xl">The work behind recognition should be as rigorous as the work it celebrates.</p><div className="mt-12 grid border-t rule-dark sm:grid-cols-3">{[["Eligibility", "Clear guidance before entry"], ["Review", "A documented evaluation path"], ["Publication", "Consent-led public profiles"]].map(([title, copy]) => <div className="border-b rule-dark py-6 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0" key={title}><p className="text-sm font-bold">{title}</p><p className="mt-2 text-sm leading-6 text-paper/60">{copy}</p></div>)}</div><div className="mt-10"><TextLink href="/judging" dark>Explore the judging framework</TextLink></div></div></div></section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-28"><div className="lg:col-span-4"><SectionLabel number="04">Stay informed</SectionLabel><h2 className="display mt-7 text-5xl leading-[.9]">When the time is right, you&apos;ll know.</h2></div><div className="lg:col-span-7 lg:col-start-6"><p className="max-w-lg text-lg leading-8 text-ink/70">Programme news should be useful, not noisy. Subscribe once the awards identity and communication plan are approved.</p><form className="mt-9 max-w-xl border-b border-ink"><label htmlFor="preview-email" className="sr-only">Email address</label><div className="flex items-center gap-3"><input id="preview-email" type="email" placeholder="Your email address" className="min-w-0 flex-1 bg-transparent py-4 text-lg outline-none placeholder:text-ink/40" /><button type="button" className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.12em]">Preview only <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition group-hover:bg-citron group-hover:text-ink"><ArrowUpRight className="h-4 w-4" /></span></button></div></form><p className="mt-3 text-xs leading-5 text-ink/45">This preview form does not collect or store email addresses.</p></div></section>
      <SiteFooter />
    </div>
  );
}
