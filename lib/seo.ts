import type { Metadata } from 'next';
import { absoluteUrl, site } from './site';

export type CmsSeo = {
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  noIndex?: boolean;
};

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export function safeSocialImage(value?: string): string {
  if (!value) return absoluteUrl('/opengraph-image.png');
  try {
    const candidate = new URL(value, site.url);
    if (candidate.protocol === 'https:' && (value.startsWith('/') ? !value.startsWith('//') : true)) return candidate.toString();
  } catch {
    // Fall through to the site-owned image below.
  }
  return absoluteUrl('/opengraph-image.png');
}

/** Resolves CMS SEO fields into safe, consistent Next metadata. */
export function contentMetadata(input: {
  path: string;
  title: string;
  description: string;
  seo?: CmsSeo | null;
  type?: 'website' | 'article';
  image?: string;
  imageAlt?: string;
  authors?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
}): Metadata {
  const seo = input.seo ?? {};
  let canonical = input.path;
  if (seo.canonicalUrl) {
    try {
      const candidate = new URL(seo.canonicalUrl, site.url);
      if (candidate.origin === site.url && !candidate.search && !candidate.hash) canonical = candidate.pathname;
    } catch {
      canonical = input.path;
    }
  }
  const image = seo.ogImage || input.image || '/opengraph-image.png';
  const title = seo.metaTitle || input.title;
  const description = seo.metaDescription || input.description;
  const absoluteImage = safeSocialImage(image);
  const robots: Metadata['robots'] = seo.noIndex
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } };

  return {
    title,
    description,
    alternates: { canonical },
    robots,
    openGraph: {
      type: input.type ?? 'website',
      siteName: site.name,
      url: absoluteUrl(canonical),
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      images: [{ url: absoluteImage, ...(input.imageAlt ? { alt: input.imageAlt } : {}) }],
      ...(input.type === 'article' ? {
        ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
        ...(input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
        ...(input.authors ? { authors: input.authors } : {}),
        ...(input.tags ? { tags: input.tags } : {}),
      } : {}),
    },
    twitter: { card: 'summary_large_image', title: seo.ogTitle || title, description: seo.ogDescription || description, images: [absoluteImage] },
  };
}
