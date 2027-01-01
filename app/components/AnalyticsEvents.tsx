'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackEvent } from '@/lib/analytics-client';

export default function AnalyticsEvents() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith('/services/')) {
      trackEvent('service_view', { service_slug: pathname.split('/').at(-1) ?? '', page_path: pathname });
    } else if (pathname.startsWith('/work/')) {
      trackEvent('case_study_view', { case_study_slug: pathname.split('/').at(-1) ?? '', page_path: pathname });
    }
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a.btn, a[data-analytics-cta]');
      if (!link) return;
      const label = (link.getAttribute('aria-label') || link.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      trackEvent('cta_click', { cta_label: label || 'Call to action', page_path: window.location.pathname });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
