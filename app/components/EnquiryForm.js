'use client';

import { useState } from 'react';
import { services } from './data';

const initial = { name: '', phone: '', location: '', service: '', message: '' };

export default function EnquiryForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.name.trim()) return 'Please enter your name.';
    if (!/^\d{10}$/.test(form.phone.trim())) return 'Please enter a valid 10-digit phone number.';
    if (!form.location.trim()) return 'Please enter your location.';
    if (!form.service) return 'Please choose a service.';
    if (!form.message.trim()) return 'Please describe your leakage issue.';
    return '';
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      setStatus({ type: 'error', message: error });
      return;
    }

    try {
      setLoading(true);
      setStatus({ type: '', message: '' });
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error('Failed');
      setStatus({ type: 'ok', message: 'Thank you! Our Chennai team will call you shortly.' });
      setForm(initial);
    } catch {
      setStatus({ type: 'error', message: 'Submission failed. Please call or WhatsApp us now.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="card space-y-4">
      <h3 className="text-xl font-bold text-brandBlue">Book Free Site Inspection</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" value={form.name} onChange={onChange} placeholder="Full Name" className="rounded-lg border border-slate-300 p-3" />
        <input name="phone" value={form.phone} onChange={onChange} placeholder="Phone Number" className="rounded-lg border border-slate-300 p-3" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="location" value={form.location} onChange={onChange} placeholder="Area / Location" className="rounded-lg border border-slate-300 p-3" />
        <select name="service" value={form.service} onChange={onChange} className="rounded-lg border border-slate-300 p-3">
          <option value="">Select Service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.name}>{service.name}</option>
          ))}
        </select>
      </div>
      <textarea
        name="message"
        value={form.message}
        onChange={onChange}
        rows={4}
        placeholder="Tell us where leakage is happening"
        className="w-full rounded-lg border border-slate-300 p-3"
      />
      <button disabled={loading} className="w-full rounded-lg bg-brandOrange py-3 font-semibold text-white disabled:opacity-70">
        {loading ? 'Submitting...' : 'Submit Enquiry'}
      </button>
      {status.message ? (
        <p className={status.type === 'ok' ? 'text-sm text-green-700' : 'text-sm text-red-600'}>{status.message}</p>
      ) : null}
    </form>
  );
}
