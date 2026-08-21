import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import ParticleText from "@/components/ParticleText";
import DriftWall from "@/components/drift-wall";
import { EventCountdown } from "@/components/event-countdown";
import { ExpressionOfInterest } from "@/components/expression-of-interest";
import { ProgrammeStatus } from "@/components/programme-status";
import { BlurText } from "@/components/blur-text";
import { CircleLink, SectionLabel, TextLink } from "@/components/ui";
import { ArrowUpRight } from "@/components/icons";

const principles = [
  ["01", "Deliberate by design", "A clear, editorial-led structure makes important information easy to find."],
  ["02", "Fair by framework", "Eligibility, evidence and review criteria are designed to be visible before entry."],
  ["03", "Considered in every detail", "Accessible interactions and honest states establish trust from the first visit."],
];

const previewEvent = {
  startsAt: "2026-12-12T18:30:00+05:30",
  timeZone: "Asia/Colombo",
};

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
      <SiteHeader inverse wide />
      <div className="ceremony-hero relative bg-ink text-paper">
        <div className="hero-aurora hero-aurora--one" aria-hidden="true" />
        <div className="hero-aurora hero-aurora--two" aria-hidden="true" />
        <main id="main">
          <section className="grain hero-stage relative mx-auto grid min-h-[620px] max-w-[1800px] overflow-hidden px-5 pb-8 pt-10 sm:px-8 lg:min-h-[840px] lg:grid-cols-12 lg:gap-10 lg:pl-12 lg:pr-0 lg:pb-9 lg:pt-10">
            <div className="hero-copy relative z-10 flex h-full flex-col lg:col-span-6">
              <div>
                <h1 className="display -mt-4 h-[190px] max-w-2xl sm:h-[205px] lg:h-[220px]">
                  <ParticleText text={"Global Synergy\nAwards"} particleSize={2.2} density={4} color="#e9d5ff" highlightColor="#a78bfa" lightColor="#6f55ae" lightHighlightColor="#a78bfa" scatter={190} gatherDuration={1600} stagger={420} pointerRepel={42} repelRadius={120} idleDrift={0.8} trigger="mount" fontSize="clamp(4rem, 14vw, 10rem)" fontWeight={800} fontFamily="inherit" verticalAlign="top" className="origin-top-left scale-[1.14] !min-h-0" glow />
                </h1>
                <BlurText text="Global Synergy Awards recognises people and teams whose ideas, leadership and commitment create meaningful change. A celebration of the work helping shape Sri Lanka's future." delay={90} animateBy="words" direction="top" stepDuration={0.55} className="mt-2 min-h-[4.5rem] max-w-none text-justify text-base leading-6 text-paper/72 sm:text-lg" />
              </div>
              <div className="mt-8">
                <ExpressionOfInterest />
                <ProgrammeStatus />
                <EventCountdown className="mt-8" {...previewEvent} />
              </div>
            </div>
            <div className="hero-visual relative mt-10 h-[500px] overflow-hidden sm:h-[620px] lg:col-span-6 lg:mt-0 lg:h-auto lg:min-h-[720px]">
              <DriftWall items={driftWallItems} columns={4} tileWidth={270} tileHeight={180} gap={20} tilt={10} turn={-8} perspective={1400} depth={72} speed={18} direction="up" variance={0.35} parallax={0.24} interactive={false} lift={28} hoverScale={1.25} fade={0} dim={1} overlayColor="#060010" overlayOpacity={0.12} radius={14} />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink/75 to-transparent" />
            </div>
          </section>
        </main>
      </div>

      <section className="mx-auto max-w-[1800px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.4fr] lg:gap-24"><SectionLabel number="01">A more considered awards experience</SectionLabel><div><p className="display max-w-4xl text-4xl leading-[.95] sm:text-5xl">Built around the information people need—before they decide to take part.</p><p className="mt-7 max-w-xl text-base leading-7 text-ink/65">This interface puts the programme, process and practical next steps in plain view. It uses only preview-safe content until the programme team approves its facts, identity and editorial materials.</p></div></div>
        <div className="mt-16 border-t rule lg:mt-24"><div className="grid lg:grid-cols-3">{principles.map(([number, title, description]) => <article key={number} className="group border-b rule py-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"><p className="font-mono text-[11px] text-ink/45">{number}</p><h2 className="display mt-12 text-3xl leading-none">{title}</h2><p className="mt-4 max-w-sm text-sm leading-6 text-ink/65">{description}</p><div className="mt-7"><CircleLink href="/about" label={`Read about ${title}`} subtle /></div></article>)}</div></div>
      </section>

      <section className="bg-[#e6e0d4] py-20 lg:py-28"><div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12"><div className="grid gap-10 lg:grid-cols-[.8fr_1.4fr]"><SectionLabel number="02">Programme architecture</SectionLabel><div><p className="display max-w-3xl text-4xl leading-[.95] sm:text-5xl">A flexible framework for individual and corporate recognition.</p><p className="mt-6 max-w-xl text-base leading-7 text-ink/65">Category titles, eligibility, evidence requirements and entry windows will be managed as approved programme data—not hard-coded page content.</p></div></div><div className="mt-14 grid gap-4 md:grid-cols-2"><article className="relative min-h-[270px] overflow-hidden bg-ink p-7 text-paper sm:p-9"><p className="eyebrow text-citron">01 / Individual</p><h2 className="display mt-16 max-w-xs text-4xl leading-[.9]">For work led by an individual.</h2><div className="absolute bottom-7 right-7"><CircleLink href="/categories" label="Explore individual category framework" /></div></article><article className="relative min-h-[270px] overflow-hidden border border-ink/20 bg-paper p-7 sm:p-9"><p className="eyebrow text-ink/45">02 / Corporate</p><h2 className="display mt-16 max-w-xs text-4xl leading-[.9]">For impact created together.</h2><div className="absolute bottom-7 right-7"><CircleLink href="/categories" label="Explore corporate category framework" subtle /></div></article></div></div></section>

      <section className="bg-ink py-20 text-paper lg:py-28"><div className="mx-auto grid max-w-[1800px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.4fr] lg:px-12"><SectionLabel number="03" light>Trust is built in the process</SectionLabel><div><p className="display max-w-3xl text-5xl leading-[.9] sm:text-6xl">The work behind recognition should be as rigorous as the work it celebrates.</p><div className="mt-12 grid border-t rule-dark sm:grid-cols-3">{[["Eligibility", "Clear guidance before entry"], ["Review", "A documented evaluation path"], ["Publication", "Consent-led public profiles"]].map(([title, copy]) => <div className="border-b rule-dark py-6 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0" key={title}><p className="text-sm font-bold">{title}</p><p className="mt-2 text-sm leading-6 text-paper/60">{copy}</p></div>)}</div><div className="mt-10"><TextLink href="/judging" dark>Explore the judging framework</TextLink></div></div></div></section>

      <section className="mx-auto grid max-w-[1800px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-28"><div className="lg:col-span-4"><SectionLabel number="04">Stay informed</SectionLabel><h2 className="display mt-7 text-5xl leading-[.9]">When the time is right, you&apos;ll know.</h2></div><div className="lg:col-span-7 lg:col-start-6"><p className="max-w-lg text-lg leading-8 text-ink/70">Programme news should be useful, not noisy. Subscribe once the awards identity and communication plan are approved.</p><form className="mt-9 max-w-xl border-b border-ink"><label htmlFor="preview-email" className="sr-only">Email address</label><div className="flex items-center gap-3"><input id="preview-email" type="email" placeholder="Your email address" className="min-w-0 flex-1 bg-transparent py-4 text-lg outline-none placeholder:text-ink/40" /><button type="button" className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.12em]">Preview only <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition group-hover:bg-citron group-hover:text-ink"><ArrowUpRight className="h-4 w-4" /></span></button></div></form><p className="mt-3 text-xs leading-5 text-ink/45">This preview form does not collect or store email addresses.</p></div></section>
      <SiteFooter wide />
    </div>
  );
}
