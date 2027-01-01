'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Elements marked `.reveal` start at opacity 0 and only become visible once
 * `.in` is added. This used to live in a one-shot script tag, which meant it
 * never ran again after a client-side navigation and left whole pages blank.
 * Keying the observer on the pathname fixes that.
 */
export default function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const show = (el: Element) => {
      el.classList.add('in');
      // Every icon inside the block, not just the first. A grid of six icons
      // lives inside one `.reveal`, and the five that were missed stayed at
      // stroke-dashoffset 200, which is to say invisible.
      if (el.classList.contains('icon')) el.classList.add('drawn');
      el.querySelectorAll('.icon').forEach((i) => i.classList.add('drawn'));
    };

    const targets = Array.from(document.querySelectorAll('.reveal:not(.in)'));
    document.querySelectorAll('.icon.draw-on-load').forEach((i) => i.classList.add('drawn'));
    if (targets.length === 0) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach(show);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
