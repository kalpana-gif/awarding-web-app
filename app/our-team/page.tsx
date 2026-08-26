import { TeamPage } from "@/components/team-page";
import { previewMetadata } from "@/lib/metadata";

export const metadata = previewMetadata("Our team", "Meet the people behind the awards platform.");

export default function OurTeamPage() { return <TeamPage />; }
