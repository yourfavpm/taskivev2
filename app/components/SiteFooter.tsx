import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { companyNav, legalNav, visibleServices, visible, primaryCta, socialLinks } from '@/lib/navigation';
import NavEntry from './NavEntry';
import CookiePreferencesLink from './CookiePreferencesLink';
import { getCmsRecord, cmsData } from '@/lib/admin/content';
import type { NavItem } from '@/lib/navigation';

type GlobalFooterConfig = { name?:string; description?:string; email?:string; offices?:typeof site.offices; companyNav?:NavItem[]; legalNav?:NavItem[]; socialLinks?:{label:string;href:string}[]; primaryCta?:NavItem };

/**
 * TASK-025. The global footer, four columns as UIUX 3.3 describes: brand,
 * services, company, contact, over a legal bar.
 *
 * Every address, phone number and email comes from lib/site.ts. The social
 * block renders only when socialLinks has verified handles in it, because
 * the spec forbids inventing accounts and an empty icon row is worse than
 * none.
 */
export default async function SiteFooter() {
  const globalRecord = await getCmsRecord<GlobalFooterConfig>('global_config','site');
  const fallbackConfig: GlobalFooterConfig = { name:site.name, description:site.description, email:site.email, offices:site.offices };
  const config = cmsData<GlobalFooterConfig>(globalRecord, fallbackConfig) ?? fallbackConfig;
  const services = visibleServices();
  const company = visible(config.companyNav ?? companyNav);
  const footerSocials = config.socialLinks ?? socialLinks;
  // Brand column plus however many link columns actually have content. The
  // grid is told the count so a missing Services column closes up instead of
  // leaving a quarter of the footer empty.
  const columns = 1 + (services.length > 0 ? 1 : 0) + 2;

  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid" style={{ '--footer-cols': columns } as CSSProperties}>
          <div className="footer-col">
            <div className="logo" style={{ marginBottom: '14px' }}>
              <Image
                src="/brand/logos/taskive-wordmark-chartreuse.svg"
                alt="Taskive"
                width={132}
                height={52}
                unoptimized
                style={{ width: '132px', height: 'auto', display: 'block' }}
              />
            </div>
            <p style={{ color: 'var(--slate)', fontSize: '14px', maxWidth: '260px' }}>
              {config.description}
            </p>
            {footerSocials.length > 0 && (
              <ul className="footer-social">
                {footerSocials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer me">{s.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {services.length > 0 && (
            <div className="footer-col">
              <h2 className="footer-col-title">Services</h2>
              {services.map((s) => <NavEntry key={s.href} item={s} />)}
            </div>
          )}

          <div className="footer-col">
            <h2 className="footer-col-title">Company</h2>
            {company.map((c) => <NavEntry key={c.href} item={c} />)}
          </div>

          <div className="footer-col">
            <h2 className="footer-col-title">Get in touch</h2>
            <Link href={(config.primaryCta ?? primaryCta).href}>{(config.primaryCta ?? primaryCta).label}</Link>
            {(config.offices ?? site.offices).map((o) => (
              <p key={o.city} style={{ color: 'var(--slate)', fontSize: '14px', marginBottom: '12px' }}>
                <strong style={{ color: 'var(--ink)' }}>{o.city}</strong><br />
                {o.street}, {o.city}, {o.country}<br />
                <a href={`tel:${o.phone}`}>{o.phoneDisplay}</a>
              </p>
            ))}
            <a href={`mailto:${config.email ?? site.email}`}>{config.email ?? site.email}</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {(config.legalNav ?? legalNav).map((l) => (
              <Link key={l.href} href={l.href} style={{ color: 'var(--slate-soft)' }}>{l.label}</Link>
            ))}
            <CookiePreferencesLink />
          </span>
        </div>
      </div>
    </footer>
  );
}
