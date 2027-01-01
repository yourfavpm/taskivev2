import type { Metadata } from 'next';
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie policy",
  description:
    "What Taskive Technologies stores in your browser, why, and how to change your analytics preference at any time.",
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    url: `${site.url}/cookie-policy`,
    title: `Cookie policy â€” ${site.shortName}`,
    description:
      "What Taskive Technologies stores in your browser, why, and how to change your analytics preference at any time.",
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="tsk">
      <div className="breadcrumb">
        <div className="wrap">
          <Link href="/">Home</Link><span className="sep">/</span><span className="current">Cookie Policy</span>
        </div>
      </div>

      <section style={{ paddingBottom: '20px' }}>
        <div className="wrap">
          <div className="eyebrow reveal"><span className="dot"></span>LEGAL</div>
          <h1 className="reveal" style={{ fontSize: 'clamp(32px,4.6vw,50px)', margin: '16px 0 14px' }}>Cookie Policy</h1>
          <p className="reveal" style={{ color: 'var(--slate)', fontSize: '16px', maxWidth: '640px' }}>
            Last updated: <strong style={{ color: 'var(--ink)' }}>August 3, 2026</strong> Â· Effective date: <strong style={{ color: 'var(--ink)' }}>August 3, 2026</strong>
          </p>
        </div>
      </section>

      <section style={{ paddingTop: '20px' }}>
        <div className="wrap cs-layout">
          <div className="cs-toc">
            <a href="#what-are-cookies" className="active">What Are Cookies</a>
            <a href="#how-we-use">How We Use Cookies</a>
            <a href="#categories">Categories We Use</a>
            <a href="#third-party-cookies">Third-Party Cookies</a>
            <a href="#managing">Managing Preferences</a>
            <a href="#changes">Changes to This Policy</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="cs-body reveal">
            <h3 id="what-are-cookies">1. What Are Cookies</h3>
            <p>Cookies are small text files placed on your device when you visit a website. They are widely used to make websites function properly, to remember your preferences, and to provide information to the site owner about how the site is used. This Cookie Policy explains what cookies and similar technologies (such as pixels, tags, and local storage) Taskive Technologies uses on taskivetech.tech (the &quot;Site&quot;), and how you can control them.</p>
            <p>This Cookie Policy forms part of, and should be read alongside, our <Link href="/privacy-policy" style={{ color: 'var(--signal)', fontWeight: 600 }}>Privacy Policy</Link>.</p>

            <h3 id="how-we-use">2. How We Use Cookies</h3>
            <p>We use cookies and similar technologies for the following general purposes:</p>
            <ul>
              <li><strong>To operate the Site.</strong> Certain cookies are necessary for core site functionality, such as remembering your progress through the &quot;Start an Engagement&quot; or &quot;Build an Outsourced Team&quot; forms, and maintaining basic security.</li>
              <li><strong>To understand usage.</strong> If you accept analytics, we measure which pages and case studies get viewed and which of them lead to an engagement request, so we can improve the Site over time. The measurement is cookieless and aggregated.</li>
              <li><strong>To remember preferences.</strong> We store your analytics choice in your browser so you are not asked again on every visit.</li>
            </ul>
            <p>We do not currently use cookies for third-party advertising or ad retargeting purposes. If this changes, this Policy will be updated accordingly and, where required by law, we will request your consent before doing so.</p>

            <h3 id="categories">3. Categories of Cookies We Use</h3>
            <p>The table below lists everything this Site stores on your device. We keep the list short on purpose: we do not use advertising, retargeting or cross-site tracking technologies of any kind.</p>

            <div className="table-scroll" tabIndex={0} role="region" aria-label="Cookies this site stores">
              <table className="cookie-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Purpose</th>
                  <th>Example</th>
                  <th>Duration</th>
                  <th>Consent required?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Strictly Necessary</td>
                  <td>Set by our hosting provider for security, routing and load balancing. We do not set any strictly necessary cookies of our own.</td>
                  <td>Hosting provider cookies (Vercel)</td>
                  <td>Session</td>
                  <td>No, essential to Site operation</td>
                </tr>
                <tr>
                  <td>Functionality</td>
                  <td>Records your analytics choice so you are not asked again. This is stored in your browser&apos;s local storage rather than in a cookie, and it never leaves your device.</td>
                  <td><code>taskive-analytics-consent</code> (local storage)</td>
                  <td>Until you clear your browser storage</td>
                  <td>No, it records a consent choice itself</td>
                </tr>
                <tr>
                  <td>Analytics / Performance</td>
                  <td>Vercel Web Analytics tells us which pages visitors view and which pages lead to an engagement request. It is cookieless and aggregated, it does not build a profile of you, and it only loads if you accept.</td>
                  <td>Vercel Web Analytics (no cookies set)</td>
                  <td>No persistent identifier is stored</td>
                  <td>Yes, it loads only after you accept</td>
                </tr>
                <tr>
                  <td>Marketing / Advertising</td>
                  <td>Not currently used on the Site. Reserved for future use if the Site adopts retargeting or ad-tracking tools.</td>
                  <td>Not currently applicable</td>
                  <td>â€”</td>
                  <td>Yes, where applicable</td>
                </tr>
              </tbody>
              </table>
            </div>

            <h3 id="third-party-cookies">4. Third-Party Cookies</h3>
            <p>The Site is hosted on Vercel, which sets cookies needed to serve and secure the pages, and which also provides the cookieless Web Analytics described above. Fonts are served from our own domain rather than a third-party font service, so no request leaves your browser for them. We use no advertising, retargeting or social tracking providers.</p>

            <h3 id="managing">5. Managing Your Cookie Preferences</h3>
            <p>You have several ways to control or limit how cookies are used on your device:</p>
            <ul>
              <li><strong>Cookie consent tool.</strong> You can update your preferences at any time via the &apos;Cookie Preferences&apos; link in the site footer.</li>
              <li><strong>Browser settings.</strong> Most browsers allow you to refuse or delete cookies through their settings. Refer to your browser&apos;s help documentation for instructions â€” settings are typically found under &quot;Privacy,&quot; &quot;Security,&quot; or &quot;Cookies&quot;:
                <ul>
                  <li>Chrome: Settings â†’ Privacy and security â†’ Cookies and other site data</li>
                  <li>Safari: Preferences â†’ Privacy â†’ Manage Website Data</li>
                  <li>Firefox: Settings â†’ Privacy &amp; Security â†’ Cookies and Site Data</li>
                  <li>Edge: Settings â†’ Cookies and site permissions</li>
                </ul>
              </li>
              <li><strong>Declining analytics.</strong> Choosing Decline in the cookie notice, or in Cookie Preferences, stops the analytics script from loading at all. Nothing is sent to measure your visit.</li>
            </ul>
            <p>Please note that blocking or deleting certain cookies, particularly strictly necessary cookies, may affect the functionality of the Site, including your ability to complete our forms.</p>

            <h3 id="changes">6. Changes to This Policy</h3>
            <p>We may update this Cookie Policy from time to time to reflect changes in the cookies and technologies we use, or for legal or regulatory reasons. We will post the updated Policy on this page with a revised &quot;Last updated&quot; date.</p>

            <h3 id="contact">7. Contact Us</h3>
            <p>Questions about this Cookie Policy can be directed to:</p>
            <p style={{ color: 'var(--ink)', fontWeight: 600 }}>
              Taskive Technologies<br />
              <span style={{ fontWeight: 400, color: 'var(--slate)' }}>
                44, Commercial Avenue, Sabo, Yaba, Lagos, Nigeria<br />
                167, Lombard Ave, Winnipeg, Canada<br />
                Email: <a href="mailto:info@taskive.tech" style={{ color: 'var(--signal)', fontWeight: 600 }}>info@taskive.tech</a>
              </span>
            </p>


          </div>
        </div>
      </section>
    </div>
  );
}

