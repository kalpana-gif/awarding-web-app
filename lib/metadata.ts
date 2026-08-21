import type { Metadata } from "next";

const siteName = "Awards Platform";

export function previewMetadata(title: string, description: string): Metadata {
  return {
    title: `${title} | ${siteName}`,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      type: "website",
    },
  };
}
