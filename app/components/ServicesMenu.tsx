'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { serviceGroups as defaultServiceGroups, servicesOverview, visible, type NavGroup } from '@/lib/navigation';
import NavEntry from './NavEntry';

/**
 * TASK-023. The services mega menu.
 *
 * Opens on click, never on hover: UIUX 3.2 rules hover-only out, and a hover
 * menu is unreachable by touch and awkward by keyboard. Escape closes and
 * returns focus to the trigger, a click outside closes, and following a link
 * closes.
 *
 * While fewer than two service pages exist this renders as a plain link to
 * the services overview, because a dropdown holding one item is worse than
 * no dropdown. See lib/navigation.ts.
 */
export default function ServicesMenu({ active = false, groups: configuredGroups }: { active?: boolean; groups?: NavGroup[] }) {
  const sourceGroups = configuredGroups ?? defaultServiceGroups;
  const hasUsefulMenu = sourceGroups.flatMap((group) => visible(group.items)).length >= 2;
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); }
    };
    const onPointer = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        if (wrapRef.current && !wrapRef.current.contains(document.activeElement)) setOpen(false);
      }, 0);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    wrapRef.current?.addEventListener('focusout', onFocusOut);
    const node = wrapRef.current;
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
      node?.removeEventListener('focusout', onFocusOut);
    };
  }, [open]);

  if (!hasUsefulMenu) {
    return (
      <Link href={servicesOverview.href} aria-current={active ? 'page' : undefined}>
        Services
      </Link>
    );
  }

  const groups = sourceGroups
    .map((g) => ({ ...g, items: visible(g.items) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="services-menu" ref={wrapRef}>
      <button
        ref={triggerRef}
        type="button"
        className="services-menu-trigger"
        aria-expanded={open}
        aria-controls="services-menu-panel"
        aria-current={active ? 'page' : undefined}
        onClick={() => setOpen((v) => !v)}
      >
        Services
        <span className={`services-menu-caret${open ? ' is-open' : ''}`} aria-hidden="true" />
      </button>

      <div
        id="services-menu-panel"
        className={`services-menu-panel${open ? ' is-open' : ''}`}
        hidden={!open}
      >
        <div className="services-menu-grid">
          {groups.map((group) => (
            <div key={group.title} className="services-menu-group">
              <p className="services-menu-group-title">{group.title}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <NavEntry item={item} onNavigate={() => setOpen(false)}>
                      <span className="services-menu-name">{item.label}</span>
                      {item.summary && <span className="services-menu-summary">{item.summary}</span>}
                    </NavEntry>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href={servicesOverview.href} className="services-menu-all" onClick={() => setOpen(false)}>
          {servicesOverview.label} →
        </Link>
      </div>
    </div>
  );
}
