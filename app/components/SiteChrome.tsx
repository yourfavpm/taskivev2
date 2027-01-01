'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import SiteHeader from './SiteHeader';
import ScrollToTop from './ScrollToTop';
import RevealOnScroll from './RevealOnScroll';
import ScrollEffects from './ScrollEffects';
import ConsentBanner from './ConsentBanner';
import AnalyticsEvents from './AnalyticsEvents';

export default function SiteChrome({ children, footer, structuredData }: { children: ReactNode; footer: ReactNode; structuredData: ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return <>{children}</>;

  return <>
    {structuredData}
    <SiteHeader />
    <main id="main">{children}</main>
    {footer}
    <ScrollToTop />
    <RevealOnScroll />
    <ScrollEffects />
    <ConsentBanner />
    <AnalyticsEvents />
  </>;
}
