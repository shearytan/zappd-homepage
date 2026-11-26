import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/space-grotesk";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://joinzappd.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Zappd — From prompt to robot.",
  description: "Describe the robot you imagine. Help shape the future of building with AI. Join the Zappd waitlist.",
  openGraph: {
    title: "Zappd — From prompt to robot.",
    description: "The future of robot building starts with an idea.",
    siteName: "Zappd",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Zappd — From prompt to robot.", description: "The future of robot building starts with an idea." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <html lang="en">
      <body>
        {children}
        {plausibleDomain && <Script defer data-domain={plausibleDomain} src="https://plausible.io/js/script.js" strategy="afterInteractive"/>}
      </body>
    </html>
  );
}
