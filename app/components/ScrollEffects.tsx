'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Scroll progress bar plus the active states for the homepage dot nav, the
 * main nav section links and the case-study table of contents.
 *
 * All of it shares one passive, rAF-throttled scroll listener. Previously this
 * was four separate unthrottled listeners, each reading layout on every event.
 */
export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const dotNavLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.dotnav a'));
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('.nav-links a[data-section]')
    );
    const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.cs-toc a'));

    const resolve = (link: HTMLAnchorElement) => {
      const href = link.getAttribute('href') ?? '';
      const hash = href.includes('#') ? `#${href.split('#')[1]}` : href;
      if (!hash.startsWith('#') || hash.length < 2) return null;
      try {
        return document.querySelector(hash);
      } catch {
        return null;
      }
    };

    const groups = [
      { links: dotNavLinks, sections: dotNavLinks.map(resolve), offset: () => window.innerHeight * 0.4, from: 0 },
      { links: navLinks, sections: navLinks.map(resolve), offset: () => 140, from: -1 },
      { links: tocLinks, sections: tocLinks.map(resolve), offset: () => 160, from: 0 },
    ].filter((g) => g.links.length > 0);

    if (!bar && groups.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      if (bar) {
        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - doc.clientHeight;
        const pct = scrollable > 0 ? (doc.scrollTop / scrollable) * 100 : 0;
        bar.style.width = `${pct}%`;
      }

      groups.forEach(({ links, sections, offset, from }) => {
        const limit = offset();
        let current = from;
        sections.forEach((section, i) => {
          if (section && section.getBoundingClientRect().top <= limit) current = i;
        });
        links.forEach((link, i) => link.classList.toggle('active', i === current));
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return null;
}
