'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  primaryNav, primaryCta, serviceGroups as defaultServiceGroups, servicesOverview, visible,
  type NavGroup, type NavItem,
} from '@/lib/navigation';
import NavEntry from './NavEntry';

/**
 * TASK-024. The mobile drawer.
 *
 * Keeps the behaviour the previous header had, which CONVENTIONS section 3
 * names as the reference: role="dialog", aria-modal, focus moved in on open
 * and back to the trigger on close, Tab trapped inside, Escape closes, body
 * scroll locked, and inert while shut so nothing behind it is tabbable.
 *
 * What is new is the nested Services accordion that UIUX 3.2 asks for. It
 * only appears when there are service pages to list.
 */
export default function MobileNav({ navItems, cta, groups: configuredGroups }: { navItems?: NavItem[]; cta?: NavItem; groups?: NavGroup[] }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const items = visible(navItems ?? primaryNav);
  const action = cta ?? primaryCta;
  const groups = configuredGroups ?? defaultServiceGroups;
  const hasServicePages = groups.flatMap((group) => visible(group.items)).length > 0;

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>('a, button')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { close(); return; }
      if (event.key !== 'Tab' || !panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        className="hamburger-btn mobile-only"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="2"
             fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`mobile-menu-modal ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
      >
        <div className="mobile-menu-header">
          <Link href="/" className="logo" onClick={close} aria-label="Taskive Technologies, home">
            <Image src="/brand/logos/taskive-wordmark-chartreuse.svg" alt="Taskive"
                   width={110} height={43} unoptimized
                   style={{ width: '110px', height: 'auto', display: 'block' }} />
          </Link>
          <button type="button" className="close-btn" onClick={close} aria-label="Close menu">
            <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2"
                 fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="mobile-menu-body" aria-label="Mobile">
          {items.map((item) =>
            item.label === 'Services' && hasServicePages ? (
              <div key={item.href} className="mobile-accordion">
                <button
                  type="button"
                  className="mobile-accordion-trigger"
                  aria-expanded={servicesOpen}
                  aria-controls="mobile-services"
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  Services
                  <span className={`mobile-accordion-caret${servicesOpen ? ' is-open' : ''}`} aria-hidden="true" />
                </button>
                <div id="mobile-services" className="mobile-accordion-panel" hidden={!servicesOpen}>
                  {groups
                    .map((g) => ({ ...g, items: visible(g.items) }))
                    .filter((g) => g.items.length > 0)
                    .map((g) => (
                      <div key={g.title}>
                        <p className="mobile-accordion-group">{g.title}</p>
                        {g.items.map((s) => (
                          <NavEntry key={s.href} item={s} onNavigate={close} />
                        ))}
                      </div>
                    ))}
                  <Link href={servicesOverview.href} onClick={close}>{servicesOverview.label}</Link>
                </div>
              </div>
            ) : (
              <NavEntry key={item.href} item={item} onNavigate={close} />
            )
          )}
        </nav>

        <div className="mobile-menu-footer">
          <Link href={action.href} className="btn btn-primary btn-lg btn-block" onClick={close}>
            {action.label}
          </Link>
        </div>
      </div>
    </>
  );
}
