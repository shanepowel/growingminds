import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { HeaderBar } from "@/components/HeaderBar";
import { SiteFooter } from "@/components/SiteFooter";
import { StatusBanner } from "@/components/StatusBanner";
import { OrganizationJsonLd } from "@/components/site/JsonLd";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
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
        className={`${bricolage.variable} ${instrumentSerif.variable} ${jakarta.variable}`}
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
