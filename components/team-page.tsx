import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { TeamCard } from "./team-card";
import { TeamPageIntro } from "./team-page-intro";

const members = [
  {
    name: "Rukshana Dissanayake",
    role: "Event Ambassador",
    description: "Actress, dance teacher and TV host, bringing warmth and visibility to the awards while celebrating the talent and stories behind every achievement.",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/rukshana-dissanayake/",
      instagram: "https://www.instagram.com/rukshana.dissanayake/",
      tiktok: "https://www.tiktok.com/@rukshana.dissanayake",
      facebook: "https://www.facebook.com/rukshana.dissanayake",
    },
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=88",
  },
  {
    name: "Manoj Uddatiyawala",
    role: "Sinhala Compere",
    description: "Veteran broadcaster and the main Sinhala compere for Global Laurel Awards 2026, bringing two decades of media experience to the celebration.",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/manoj-uddatiyawala/",
      instagram: "https://www.instagram.com/manoj.uddatiyawala/",
      tiktok: "https://www.tiktok.com/@manoj.uddatiyawala",
      facebook: "https://www.facebook.com/manoj.uddatiyawala",
    },
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=88",
  },
  {
    name: "Ayesha Fernando",
    role: "Guest Experience Lead",
    description: "Creating thoughtful, welcoming moments for every guest from their first arrival through the final celebration.",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/ayesha-fernando/",
      instagram: "https://www.instagram.com/ayesha.fernando/",
      tiktok: "https://www.tiktok.com/@ayesha.fernando",
      facebook: "https://www.facebook.com/ayesha.fernando",
    },
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=88",
  },
  {
    name: "Dilan Perera",
    role: "Communications Lead",
    description: "Leading the stories, updates and community connections that bring the Awards Platform experience together.",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/dilan-perera/",
      instagram: "https://www.instagram.com/dilan.perera/",
      tiktok: "https://www.tiktok.com/@dilan.perera",
      facebook: "https://www.facebook.com/dilan.perera",
    },
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=88",
  },
] as const;

export function TeamPage() {
  return (
    <div className="theme-awards team-page min-h-screen overflow-hidden">
      <SiteHeader inverse wide />
      <main id="main" className="pt-[6.75rem] sm:pt-[7.75rem]">
        <TeamPageIntro />
        <section className="mx-auto w-[calc(100%-2rem)] max-w-[1800px] pb-24 lg:pb-32">
          <div className="team-directory-shell px-4 py-3 sm:px-9 sm:py-5 lg:px-12 lg:py-6">
            <div className="mx-auto grid max-w-[1472px] gap-6 md:grid-cols-2 lg:gap-8">
              {members.map((member, index) => <TeamCard key={member.name} index={index} {...member} />)}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter wide />
    </div>
  );
}
