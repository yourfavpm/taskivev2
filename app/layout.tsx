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

import SiteFooter from "./components/SiteFooter";
import SiteChrome from "./components/SiteChrome";
import StructuredData from "./components/StructuredData";
import { site } from "@/lib/site";
import { getCmsRecord } from "@/lib/admin/content";
import { safeSocialImage } from "@/lib/seo";
import "./brand/tokens.css";
import "./globals.css";
import "../public/style.css";

const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} â€” Software consulting and product engineering`,
    template: `%s â€” ${site.shortName}`,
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
    title: `${site.name} â€” Software consulting and product engineering`,
    description: site.description,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Taskive Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} â€” Software consulting and product engineering`,
    description: site.description,
    images: ["/twitter-image.png"],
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
  const seo = ((global?.status === 'draft' ? global.draft_seo : global?.published_seo) ?? {}) as { title?: string; description?: string; metaTitle?: string; metaDescription?: string; keywords?: string[]; noIndex?: boolean; openGraphImage?: string; ogImage?: string; ogTitle?: string; ogDescription?: string; canonicalUrl?: string };
  return {
    ...baseMetadata,
    ...(seo.metaTitle || seo.title ? { title: { default: seo.metaTitle || seo.title!, template: `%s â€” ${site.shortName}` } } : {}),
    ...(seo.metaDescription || seo.description ? { description: seo.metaDescription || seo.description } : {}),
    ...(seo.keywords ? { keywords: seo.keywords } : {}),
    ...(seo.canonicalUrl ? { alternates: { canonical: seo.canonicalUrl } } : {}),
    ...(seo.noIndex || global?.status === 'draft' ? { robots: { index: false, follow: false, googleBot: { index: false, follow: false } } } : {}),
    ...(seo.ogImage || seo.openGraphImage ? { openGraph: { ...baseMetadata.openGraph, title: seo.ogTitle || seo.metaTitle || seo.title || baseMetadata.openGraph?.title, description: seo.ogDescription || seo.metaDescription || seo.description || site.description, images: [{ url: safeSocialImage(seo.ogImage || seo.openGraphImage) }] }, twitter: { ...baseMetadata.twitter, title: seo.ogTitle || seo.metaTitle || seo.title || baseMetadata.twitter?.title, description: seo.ogDescription || seo.metaDescription || seo.description || site.description, images: [safeSocialImage(seo.ogImage || seo.openGraphImage)] } } : {}),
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
        <SiteChrome footer={<SiteFooter />} structuredData={<StructuredData />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}

