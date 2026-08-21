import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Awards Platform | Private preview",
  description: "A private design preview for an awards platform. Event details are awaiting approval.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeScript = `(() => { try { const saved = localStorage.getItem('awards-platform-theme'); document.documentElement.dataset.theme = saved === 'dark' || saved === 'light' ? saved : 'light'; } catch { document.documentElement.dataset.theme = 'light'; } })();`;

  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
