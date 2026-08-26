import type { ReactNode } from "react";
import { AwardsInfoCard, type AwardsInfoCardProps } from "./awards-info-card";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { TeamPageIntro } from "./team-page-intro";

type AwardsPageTemplateProps = {
  title: string;
  description: string;
  cards?: Omit<AwardsInfoCardProps, "index">[];
  children?: ReactNode;
  allowViewportOverflow?: boolean;
};

export function AwardsPageTemplate({ title, description, cards = [], children, allowViewportOverflow = false }: AwardsPageTemplateProps) {
  return (
    <div className={`theme-awards team-page min-h-screen ${allowViewportOverflow ? "" : "overflow-hidden"}`}>
      <SiteHeader inverse wide />
      <main id="main" className="pt-[6.75rem] sm:pt-[7.75rem]">
        <TeamPageIntro title={title} description={description} />
        <section className="mx-auto w-[calc(100%-2rem)] max-w-[1800px] pb-24 lg:pb-32">
          {children ?? (
            <div className="team-directory-shell px-4 py-3 sm:px-9 sm:py-5 lg:px-12 lg:py-6">
              <div className="mx-auto grid max-w-[1472px] gap-6 md:grid-cols-2 lg:gap-8">
                {cards.map((card, index) => <AwardsInfoCard key={card.title} index={index} {...card} />)}
              </div>
            </div>
          )}
        </section>
      </main>
      <SiteFooter wide />
    </div>
  );
}
