'use client';

import { useState, useRef } from 'react';
import { site } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent';

export default function OutsourcedTeamForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const formContainerRef = useRef<HTMLDivElement>(null);

  const isSubmitted = status === 'sent';
  const loading = status === 'sending';

  const handleFocus = (e: React.FocusEvent<HTMLElement>) => {
    if (window.innerWidth < 768) {
      setTimeout(() => {
        e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const rolesNeeded: string[] = [];
    form
      .querySelectorAll<HTMLInputElement>('input[data-team-capability]:checked')
      .forEach((cb) => rolesNeeded.push(cb.value));

    try {
      const response = await fetch('/api/outsourced-team', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, rolesNeeded }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          payload.error ||
            `We could not send that just now. Please try again, or email ${site.email}.`
        );
      }

      setStatus('sent');
      setTimeout(() => {
        formContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setStatus('idle');
      setError(
        err instanceof Error
          ? err.message
          : `Something went wrong. Please try again, or email ${site.email}.`
      );
    }
  };

  return (
        <section id="outsourced-team">
          <div className="wrap">
            <div className="outsourced-section reveal" ref={formContainerRef}>

              {isSubmitted ? (
                /* ── SUCCESS STATE ─────────────────────────────────── */
                <div style={{
                  textAlign: 'center',
                  padding: '64px 24px',
                  maxWidth: '600px',
                  margin: '0 auto',
                }}>
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'var(--signal-dim)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px',
                  }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--signal)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '16px' }}>
                    <span className="dot"></span>REQUEST RECEIVED
                  </div>
                  <h2 style={{ fontSize: 'clamp(24px,3.5vw,36px)', marginBottom: '16px', lineHeight: 1.2 }}>
                    Your product team enquiry has been received.
                  </h2>
                  <p style={{ color: 'var(--slate)', fontSize: '16px', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto 28px' }}>
                    The Taskive team will review your product context, requested capabilities and engagement objectives before discussing a suitable partnership structure.
                  </p>
                  <p style={{ fontSize: '14px', color: 'var(--slate-soft)' }}>
                    Questions in the meantime? Reply to the confirmation email or write to{' '}
                    <a href={`mailto:${site.email}`} style={{ color: 'var(--signal)' }}>{site.email}</a>.
                  </p>
                </div>
              ) : (
                /* ── FORM STATE ─────────────────────────────────────── */
                <div className="outsourced-grid">
                  <div className="outsourced-copy">
                    <div className="eyebrow"><span className="dot"></span>FEATURED SERVICE</div>
                    <h2>Tell us what your product team needs to deliver.</h2>
                    <p>Share the product context, roadmap priorities and collaboration needs. Taskive will review the requirements and discuss a suitable engineering partnership structure.</p>
                    <ul className="outsourced-list">
                      <li>A working model shaped around your product and roadmap</li>
                      <li>Responsibilities and capabilities assessed against the agreed scope</li>
                      <li>Communication and delivery visibility agreed together</li>
                      <li>Use of your tools and repositories where agreed</li>
                      <li>Priorities reviewed as product needs evolve</li>
                    </ul>
                    <p style={{ fontSize: '14px', color: 'var(--slate)', maxWidth: '440px', marginBottom: 0 }}>
                      You do not need to define exact roles or headcount to start a conversation.
                    </p>
                  </div>

                  <div className="outsourced-form">
                    <h4>Product and engagement details</h4>
                    <p>Share what you know. Role details can remain open while Taskive reviews the product context.</p>
                    <form onSubmit={handleSubmit}>
                    {/* Honeypot. Hidden from people, irresistible to bots. */}
                    <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                      <label htmlFor="ot-companyWebsite">Company website</label>
                      <input type="text" id="ot-companyWebsite" name="companyWebsite" tabIndex={-1} autoComplete="off" />
                    </div>
                      <div className="field-row">
                        <div className="field">
                          <label>Full name</label>
                          <input type="text" name="fullName" placeholder="Jordan Lee" maxLength={120} autoComplete="name" required onFocus={handleFocus} />
                        </div>
                        <div className="field">
                          <label>Work email</label>
                          <input type="email" name="email" placeholder="jordan@company.com" maxLength={254} autoComplete="email" required onFocus={handleFocus} />
                        </div>
                      </div>
                      <div className="field">
                        <label>Company name</label>
                        <input type="text" name="companyName" placeholder="Company Inc." maxLength={160} autoComplete="organization" required onFocus={handleFocus} />
                      </div>
                      <div className="field-row">
                        <div className="field"><label>Company website, if available</label><input type="url" name="organizationWebsite" placeholder="https://company.com" maxLength={300} autoComplete="url" onFocus={handleFocus} /></div>
                        <div className="field"><label>Company size, if known</label><select name="companySize" onFocus={handleFocus}><option value="Not sure yet">Not sure yet</option><option>1–10</option><option>11–50</option><option>51–200</option><option>201–1,000</option><option>1,000+</option></select></div>
                      </div>
                      <div className="field-row">
                        <div className="field"><label>Industry</label><input type="text" name="industry" maxLength={120} placeholder="For example, education or SaaS" onFocus={handleFocus} /></div>
                        <div className="field"><label>Product stage</label><select name="productStage" onFocus={handleFocus}><option value="Not sure yet">Not sure yet</option><option>Idea or discovery</option><option>In development</option><option>Live product</option><option>Scaling or modernising</option></select></div>
                      </div>
                      <div className="field-row">
                        <div className="field"><label>Do you have a product roadmap?</label><select name="roadmapStatus" onFocus={handleFocus}><option value="Not sure yet">Not sure yet</option><option>Yes</option><option>In progress</option><option>Not yet</option></select></div>
                        <div className="field"><label>Current team structure</label><input type="text" name="currentTeam" maxLength={240} placeholder="Optional" onFocus={handleFocus} /></div>
                      </div>
                      <div className="field">
                          <label>Which capabilities should we consider?</label>
                        <div className="checkbox-grid">
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Product management" /> Product management</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Product design / UI/UX" /> Product design / UI/UX</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Frontend engineering" /> Frontend engineering</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Backend engineering" /> Backend engineering</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Full-stack engineering" /> Full-stack engineering</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Mobile engineering" /> Mobile engineering</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="AI / machine learning engineering" /> AI / machine learning engineering</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="DevOps / cloud engineering" /> DevOps / cloud engineering</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="QA / test engineering" /> QA / test engineering</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Technical leadership" /> Technical leadership</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Technical architecture" /> Technical architecture</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Delivery coordination" /> Delivery coordination</label>
                          <label className="checkbox-item"><input type="checkbox" data-team-capability value="Not sure / recommend team structure" /> Not sure yet</label>
                        </div>
                      </div>
                      <div className="field">
                        <label className="checkbox-item"><input type="checkbox" data-team-capability value="Taskive recommendation requested" /> I&apos;d like Taskive to recommend the team structure.</label>
                      </div>
                      <div className="field-row">
                        <div className="field">
                          <label>Team size, if known</label>
                          <select name="estimatedTeamSize" onFocus={handleFocus}>
                            <option value="Not sure yet">Not sure yet</option>
                            <option>1–2 people</option>
                            <option>3–5 people</option>
                            <option>6–10 people</option>
                          </select>
                        </div>
                        <div className="field"><label>Desired start timeline</label><select name="startTimeline" onFocus={handleFocus}><option value="Not sure yet">Not sure yet</option><option>As soon as practical</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>Later</option></select></div>
                      </div>
                      <div className="field">
                        <label>Expected partnership duration</label>
                        <select name="engagementLength" onFocus={handleFocus}>
                          <option value="Not sure yet">Not sure yet</option>
                          <option>3–6 months</option>
                          <option>6–12 months</option>
                          <option>Ongoing / open-ended</option>
                        </select>
                      </div>
                      <div className="field">
                        <label>Existing technologies or tools, if relevant</label>
                        <input type="text" name="existingTools" maxLength={500} placeholder="Optional" onFocus={handleFocus} />
                      </div>
                      <div className="field">
                        <label>Product context and roadmap priorities</label>
                        <textarea name="description" rows={4} maxLength={4000} placeholder="What are you building, what stage is it at, and what are the main priorities?" required onFocus={handleFocus}></textarea>
                      </div>
                      <div className="field"><label className="checkbox-item"><input type="checkbox" name="consent" value="accepted" required /> I agree that Taskive may use these details to review and respond to my product team enquiry. See the <a href="/privacy-policy">Privacy Policy</a>.</label></div>

                      {error && (
                        <div role="alert" style={{ marginTop: '16px', color: 'var(--state-error)', fontSize: '14px', padding: '12px', backgroundColor: 'rgba(255,107,107,0.10)', border: '1px solid var(--state-error)', borderRadius: 'var(--radius)', marginBottom: '16px' }}>
                          {error}
                        </div>
                      )}

                      <button type="submit" className="btn btn-primary btn-lg btn-block ot-submit" disabled={loading}>
                        {loading ? 'Sending…' : 'Send Product Team Enquiry →'}
                      </button>
                    </form>
                  </div>
                </div>
              )}

            </div>
          </div>
        </section>
  );
}
