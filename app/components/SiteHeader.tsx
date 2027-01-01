'use client';

import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { primaryNav, primaryCta, visible } from '@/lib/navigation';
import NavEntry from './NavEntry';
import ServicesMenu from './ServicesMenu';
import MobileNav from './MobileNav';
import { useEffect, useState } from 'react';
import type { NavGroup, NavItem } from '@/lib/navigation';

/**
 * TASK-022. The global header: branding, primary navigation, the main CTA,
 * and the mobile trigger. Identical on every public page.
 *
 * Navigation comes from lib/navigation.ts and is filtered to routes that
 * exist, so the six items UIUX 3.1 specifies appear as their pages land
 * rather than as dead links now.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [config,setConfig] = useState<{primaryNav?:NavItem[];primaryCta?:NavItem;serviceGroups?:NavGroup[];tagline?:string} | null>(null);
  useEffect(()=>{let active=true;fetch('/api/site-config').then((r)=>r.json()).then((j)=>{if(active&&j.config)setConfig(j.config)}).catch(()=>undefined);return()=>{active=false}},[]);
  const items = visible(config?.primaryNav ?? primaryNav);
  const cta = config?.primaryCta ?? primaryCta;
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>

      <header className="site-header">
        <div className="utility-bar">
          <div className="wrap">
            <span>{config?.tagline ?? 'Software consulting and product engineering for business-critical systems'}</span>
            <Link href="/work">View our case studies →</Link>
          </div>
        </div>

        <div className="wrap">
          <nav className="main-nav" aria-label="Primary">
            <Link href="/" className="logo" aria-label="Taskive Technologies, home">
              <Image
                src="/brand/logos/taskive-wordmark-chartreuse.svg"
                alt="Taskive"
                width={120}
                height={47}
                priority
                unoptimized
                style={{ width: '120px', height: 'auto', display: 'block' }}
              />
            </Link>

            <div className="nav-links desktop-only">
              {items.map((item) =>
                item.label === 'Services' ? (
                  <ServicesMenu key={item.href} active={isActive(item.href)} groups={config?.serviceGroups} />
                ) : (
                  <NavEntry
                    key={item.href}
                    item={item}
                    active={isActive(item.href)}
                    className={item.live && isActive(item.href) ? 'active' : ''}
                  />
                )
              )}
            </div>

            <Link href={cta.href} className="btn btn-primary nav-cta desktop-only">
              {cta.label}
            </Link>

            <MobileNav navItems={config?.primaryNav} cta={config?.primaryCta} groups={config?.serviceGroups} />
          </nav>
        </div>
      </header>
    </>
  );
}
