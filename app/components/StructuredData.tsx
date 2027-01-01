import { site, absoluteUrl } from '@/lib/site';

const organization = {
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: absoluteUrl('/icon-512.png'),
  image: absoluteUrl('/opengraph-image.png'),
  description: site.description,
  email: site.email,
  address: site.offices.map((office) => ({
    '@type': 'PostalAddress',
    streetAddress: office.street,
    addressLocality: office.city,
    addressRegion: office.region,
    addressCountry: office.countryCode,
  })),
  contactPoint: site.offices.map((office) => ({
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: office.phone,
    email: site.email,
    areaServed: office.countryCode,
    availableLanguage: 'en',
  })),
};

const website = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: site.description,
  publisher: { '@id': `${site.url}/#organization` },
};

const services = [
  ['Product strategy', 'Discovery, scoping and technical direction for platforms that have to work on day one.'],
  ['Custom engineering', 'Full-lifecycle product builds, from architecture through to production ownership.'],
  ['Platform modernization', 'Replacing and rebuilding systems that have outgrown how they were first built.'],
  ['AI and automation', 'Automating operational workflows and embedding AI where it changes the unit economics.'],
  ['Systems integration', 'Connecting the tools, data and services a business already runs on.'],
  ['Outsourced product teams', 'A dedicated design, engineering and delivery team embedded in your roadmap.'],
].map(([name, description]) => ({
  '@type': 'Service',
  name,
  description,
  provider: { '@id': `${site.url}/#organization` },
  areaServed: ['NG', 'CA', 'US', 'GB'],
}));

const graph = { '@context': 'https://schema.org', '@graph': [organization, website, ...services] };

/** Organization, WebSite and Service markup, rendered once in the root layout. */
export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // Static, author-controlled JSON. No user input reaches this.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
