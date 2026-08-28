import Link from "next/link";
import { ArrowUpRight } from "./icons";
import { ProgrammeTrophyViewer } from "./programme-trophy-viewer";
import { SectionLabel, TextLink } from "./ui";

const entryPaths = [
  {
    number: "01",
    title: "Individual recognition",
    description: "For achievement, leadership and service shaped by one person.",
    href: "/apply/individual",
  },
  {
    number: "02",
    title: "Corporate recognition",
    description: "For organisations creating sustained impact together.",
    href: "/apply/corporate",
  },
];

export function ProgrammeArchitecture() {
  return (
    <section aria-labelledby="programme-architecture-title" className="home-architecture programme-architecture relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute right-[4%] top-14 hidden grid-cols-6 gap-x-11 gap-y-10 text-[13px] text-violet/20 lg:grid" aria-hidden="true">
        {Array.from({ length: 30 }, (_, index) => <span key={index}>✦</span>)}
      </div>
      <div className="pointer-events-none absolute -right-16 bottom-6 h-44 w-80 rotate-[19deg] rounded-[50%] border-2 border-gold/45" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-4 bottom-11 h-20 w-56 rotate-[19deg] rounded-[50%] border border-gold/25" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1800px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
        <div className="lg:col-span-5">
          <SectionLabel number="02">Programme architecture</SectionLabel>
          <p className="eyebrow mt-10 text-violet">Built for meaningful recognition</p>
          <h2 id="programme-architecture-title" className="display mt-4 max-w-xl text-5xl leading-[.88] sm:text-6xl">A stage for work that moves Sri Lanka forward.</h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-ink/65">Whether achievement is led by an individual or built across an organisation, the programme will offer a clear route from entry to recognition.</p>

          <div className="mt-10 border-y rule">
            {entryPaths.map(({ number, title, description, href }) => (
              <Link key={title} href={href} className="group grid gap-3 border-b rule py-5 last:border-b-0 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-6">
                <span className="font-mono text-[11px] text-ink/45">{number}</span>
                <span>
                  <span className="block text-sm font-bold">{title}</span>
                  <span className="mt-1 block text-sm leading-6 text-ink/60">{description}</span>
                </span>
                <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-ink/20 transition group-hover:border-ink group-hover:bg-ink group-hover:text-paper sm:inline-flex">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <TextLink href="/categories">Explore the category framework</TextLink>
          </div>
        </div>

        <figure aria-label="Interactive three-dimensional Global Synergy Awards trophy" className="relative mx-auto h-[30rem] w-full max-w-[34rem] lg:col-span-6 lg:col-start-7 lg:h-[36rem] lg:max-w-none">
          <div className="pointer-events-none absolute inset-x-[16%] bottom-[17%] h-24 rounded-[50%] bg-violet/30 blur-3xl" aria-hidden="true" />
          <ProgrammeTrophyViewer />
        </figure>
      </div>
    </section>
  );
}
