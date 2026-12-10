'use client';
import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

export default function EnquiryForm({ defaultProduct = '' }: { defaultProduct?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [msg, setMsg] = useState('');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const r = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setState('ok'); return; }
      setMsg(j.error === 'not_configured' ? 'Our enquiry mailbox is not connected yet — please email or WhatsApp us directly.' : 'Something went wrong. Please check your details or contact us directly.');
    } catch { setMsg('Network error. Please try again or contact us directly.'); }
    setState('err');
  }

  if (state === 'ok')
    return (
      <div className="form-ok">
        <CheckCircle2 size={44} />
        <h3>Enquiry received</h3>
        <p>Thank you — our team will reply with specifications and an indicative offer shortly.</p>
      </div>
    );

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-row">
        <label>Full name<input name="Name" required autoComplete="name" /></label>
        <label>Company<input name="Company" autoComplete="organization" /></label>
      </div>
      <div className="form-row">
        <label>Email<input name="Email" type="email" required autoComplete="email" /></label>
        <label>Country<input name="Country" required autoComplete="country-name" /></label>
      </div>
      <div className="form-row">
        <label>Product
          <select name="Product" defaultValue={defaultProduct}>
            <option value="">Select a product</option>
            <option>Coconut Shell Charcoal</option>
            <option>Copra</option>
            <option>Both products</option>
          </select>
        </label>
        <label>Quantity (MT / containers)<input name="Quantity / pack count" placeholder="e.g. 2 × 40′ HC" /></label>
      </div>
      <div className="form-row">
        <label>Destination port<input name="Destination port" /></label>
        <label>Required delivery<input name="Required delivery" placeholder="e.g. Q3 2027" /></label>
      </div>
      <label>Message<textarea name="Message" rows={4} placeholder="Tell us about your specification, packing and payment terms." /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {state === 'err' && <p className="form-err">{msg}</p>}
      <button className="btn btn-brand" disabled={state === 'sending'}>
        {state === 'sending' ? <>Sending <Loader2 size={16} className="spin" /></> : <>Send enquiry <ArrowRight size={16} /></>}
      </button>
    </form>
  );
}
