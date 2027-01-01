'use client';

import { useEffect, useState } from 'react';

type Account = { currency: 'USD' | 'NGN'; account_name: string; bank_name: string; account_number: string; bank_address: string; routing_number: string; swift_code: string; iban: string; payment_instructions: string };
const empty = (currency: Account['currency']): Account => ({ currency, account_name: '', bank_name: '', account_number: '', bank_address: '', routing_number: '', swift_code: '', iban: '', payment_instructions: '' });

export default function BillingSettings() {
  const [accounts, setAccounts] = useState<Record<'USD' | 'NGN', Account>>({ USD: empty('USD'), NGN: empty('NGN') });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('Loading billing details…');
  useEffect(() => {
    let active = true;
    fetch('/api/admin/settings/billing', { cache: 'no-store' }).then(async (response) => {
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || 'Could not load billing details.');
      if (active) { setAccounts({ USD: { ...empty('USD'), ...body.accounts.USD }, NGN: { ...empty('NGN'), ...body.accounts.NGN } }); setMessage(''); }
    }).catch((error) => { if (active) setMessage(error instanceof Error ? error.message : 'Could not load billing details.'); });
    return () => { active = false; };
  }, []);
  function change(currency: Account['currency'], field: keyof Account, value: string) { setAccounts((current) => ({ ...current, [currency]: { ...current[currency], [field]: value } })); }
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage('Saving account details…');
    try {
      const response = await fetch('/api/admin/settings/billing', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(accounts) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || 'Could not save billing details.');
      setMessage('USD and NGN invoice payment details saved.');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not save billing details.'); }
    finally { setBusy(false); }
  }
  const field = (currency: Account['currency'], key: keyof Account, label: string, options: { required?: boolean; multiline?: boolean; hint?: string } = {}) => <label>{label}{options.multiline ? <textarea rows={3} value={accounts[currency][key]} onChange={(event) => change(currency, key, event.target.value)} /> : <input value={accounts[currency][key]} required={options.required} onChange={(event) => change(currency, key, event.target.value)} />}{options.hint && <small className="admin-muted">{options.hint}</small>}</label>;
  return <form onSubmit={save}>
    {message && <p className="admin-message" role="status">{message}</p>}
    <p className="admin-muted">These private details are added to invoices in the matching currency. Review account numbers carefully before saving.</p>
    <div className="admin-grid billing-account-grid">
      {(['USD', 'NGN'] as const).map((currency) => <section className="admin-panel" key={currency}><h2>{currency} account</h2><p className="admin-muted">{currency === 'USD' ? 'United States dollar invoices' : 'Nigerian naira invoices'}</p><div className="admin-form">{field(currency, 'account_name', 'Account name', { required: true })}{field(currency, 'bank_name', 'Bank name', { required: true })}{field(currency, 'account_number', 'Account number', { required: true })}{field(currency, 'routing_number', currency === 'USD' ? 'Routing / ABA number' : 'Bank code')}{field(currency, 'swift_code', 'SWIFT / BIC')}{field(currency, 'iban', 'IBAN')}{field(currency, 'bank_address', 'Bank address', { multiline: true })}{field(currency, 'payment_instructions', 'Additional payment instructions', { multiline: true, hint: 'Optional notes printed on the invoice and included in the email.' })}</div></section>)}
    </div>
    <button className="admin-button" disabled={busy}>{busy ? 'Saving…' : 'Save billing details'}</button>
  </form>;
}
