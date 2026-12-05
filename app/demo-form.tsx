'use client';
import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';

// Website leads go to the core banking API, which stores them for the business team.
const LEAD_ENDPOINT = 'https://core-banking-api.vapicha.com/api/website/submitWebsiteLead';

/** Sends the demo/contact form to the core banking API. Throws with a readable message on failure. */
export async function submitWebsiteLead(form: HTMLFormElement) {
 const field = (name: string) => String(new FormData(form).get(name) ?? '').trim();
 if (field('website')) throw new Error('Your request could not be sent.');
 const response = await fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: field('name'), email: field('email'), institution: field('institution'), institutionType: field('type'), message: field('message'), privacyAccepted: true }) });
 const result = await response.json().catch(() => null);
 if (!response.ok) throw new Error((result && (result.message || result.error)) || 'Your request could not be sent. Please try again.');
}

export function useSend() {
 const [state, setState] = useState<'idle'|'sending'|'sent'|'error'>('idle');
 const [error, setError] = useState('');
 async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.currentTarget;
  setState('sending');
  try { await submitWebsiteLead(form); setState('sent'); form.reset(); }
  catch (err) { setState('error'); setError(err instanceof Error ? err.message : 'Your request could not be sent. Please try again.'); }
 }
 return { state, error, submit };
}

export function Honeypot() { return <div className="contact-trap" aria-hidden="true"><label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off"/></label></div>; }

export function FormStatus({ state, error, sent }: { state: string; error: string; sent: string }) {
 if (state === 'sent') return <p className="form-status" role="status">{sent}</p>;
 if (state === 'error') return <p className="form-status form-error" role="alert">{error} You can also email <a href="mailto:hello@vapicha.africa">hello@vapicha.africa</a>.</p>;
 return null;
}

export default function DemoForm({ submitLabel = 'Send demo request' }: { submitLabel?: string }) {
 const { state, error, submit } = useSend();
 return <form onSubmit={submit}>
 <div className="form-grid">
 <label>Your name<input name="name" autoComplete="name" placeholder="Your full name" required maxLength={150}/></label>
 <label>Work email<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254}/></label>
 <label>Institution<input name="institution" autoComplete="organization" placeholder="Organization name" required maxLength={200}/></label>
 <label>Institution type<select name="type">{['Microfinance bank','Cooperative','Fintech lender','NGO / MFI','Thrift & savings group','Other'].map(t=><option key={t}>{t}</option>)}</select></label>
 <label className="full-width">What would you like to improve?<textarea name="message" placeholder="Tell us about your lending operations" rows={3} maxLength={5000}/></label>
 </div>
 <Honeypot/>
 <button className="button" type="submit" disabled={state==='sending'}>{state==='sending'?'Sending…':submitLabel} <Mail size={17}/></button>
 <FormStatus state={state} error={error} sent="Your request has been sent. Our business team will be in touch."/>
 </form>;
}
