import Link from "next/link";
import { absoluteUrl } from "@/lib/site";
import { safeJsonLd } from "@/lib/seo";

export interface Crumb {
  label: string;
  /** Omitted on the final crumb, which is the current page. */
  href?: string;
}

export interface BreadcrumbProps {
  items: Crumb[];
  /** Emits BreadcrumbList JSON-LD alongside the markup. */
  structuredData?: boolean;
}

/**
 * TASK-019. Semantic breadcrumb: a nav landmark, an ordered list, and
 * aria-current on the page you are on. The last crumb is never a link,
 * because a link to the current page is a control that does nothing.
 */
export default function Breadcrumb({ items, structuredData = true }: BreadcrumbProps) {
  if (items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };

  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol>
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={`${item.label}-${i}`}>
                {item.href && !last ? (
                  <Link href={item.href}>{item.label}</Link>
                ) : (
                  <span className="current" aria-current="page">{item.label}</span>
                )}
                {!last && <span className="sep" aria-hidden="true">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
      )}
    </>
  );
}

