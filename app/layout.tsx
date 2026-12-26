import type { Metadata } from "next";
import { Newsreader, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { HeaderBar } from "@/components/HeaderBar";
import { SiteFooter } from "@/components/SiteFooter";
import { StatusBanner } from "@/components/StatusBanner";
import { OrganizationJsonLd } from "@/components/site/JsonLd";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.business.domain}`),
  title: {
    default: `${site.business.name} · ${site.business.tagline}`,
    template: `%s · ${site.business.name}`,
  },
  description: site.hero.lead,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.business.name,
    title: `${site.business.name} · ${site.business.tagline}`,
    description: site.hero.lead,
    url: `https://${site.business.domain}`,
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <body
        className={`${newsreader.variable} ${dmSans.variable} ${ibmMono.variable}`}
      >
        <HeaderBar />
        <StatusBanner />
        <main>{children}</main>
        <SiteFooter />
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
