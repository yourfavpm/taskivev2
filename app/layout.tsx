import type { Metadata, Viewport } from "next";

import "@fontsource/geist-sans/500.css";
import "@fontsource/geist-sans/600.css";
import "@fontsource/geist-sans/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";

import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ScrollToTop from "./components/ScrollToTop";
import RevealOnScroll from "./components/RevealOnScroll";
import ScrollEffects from "./components/ScrollEffects";
import ConsentBanner from "./components/ConsentBanner";
import StructuredData from "./components/StructuredData";
import { site } from "@/lib/site";
import { getCmsRecord } from "@/lib/admin/content";
import "./brand/tokens.css";
import "./globals.css";
import "../public/style.css";

const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Software consulting and product engineering`,
    template: `%s — ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software consulting",
    "product engineering",
    "outsourced development team",
    "platform modernization",
    "custom software Nigeria",
    "software company Lagos",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.url,
    title: `${site.name} — Software consulting and product engineering`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Software consulting and product engineering`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export async function generateMetadata(): Promise<Metadata> {
  const global = await getCmsRecord<Record<string, unknown>>('global_config', 'site');
  const seo = ((global?.status === 'draft' ? global.draft_seo : global?.published_seo) ?? {}) as { title?: string; description?: string; keywords?: string[] };
  return {
    ...baseMetadata,
    ...(seo.title ? { title: { default: seo.title, template: `%s — ${site.shortName}` } } : {}),
    ...(seo.description ? { description: seo.description } : {}),
    ...(seo.keywords ? { keywords: seo.keywords } : {}),
  };
}

export const viewport: Viewport = {
  themeColor: "#0A0B0D",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <StructuredData />
        <SiteHeader />

        <main id="main">{children}</main>

        <SiteFooter />

        <ScrollToTop />
        <RevealOnScroll />
        <ScrollEffects />
        <ConsentBanner />
      </body>
    </html>
  );
}
