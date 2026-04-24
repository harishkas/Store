'use client';

import { FormEvent, useState } from 'react';

const initialState = {
  name: '',
  phone: '',
  location: '',
  service: '',
  message: ''
};

export function LeadForm() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState('');

  const submitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('Submitting...');

    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      setStatus('Thank you! Our team will call you shortly.');
      setFormData(initialState);
      return;
    }

    const error = await response.json();
    setStatus(error.error ?? 'Unable to submit now. Please call us directly.');
  };

  return (
    <form className="space-y-4 rounded-2xl bg-white p-6 shadow-soft" onSubmit={submitHandler}>
      <h3 className="text-xl font-bold text-brandBlue">Get Free Inspection</h3>
      {[
        ['name', 'Name'],
        ['phone', 'Phone'],
        ['location', 'Location'],
        ['service', 'Service Required']
      ].map(([key, label]) => (
        <div key={key}>
          <label htmlFor={key} className="mb-1 block text-sm font-medium text-slate-700">
            {label}
          </label>
          <input
            id={key}
            required
            value={formData[key as keyof typeof formData]}
            onChange={(event) => setFormData((prev) => ({ ...prev, [key]: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:border-brandBlue focus:outline-none"
          />
        </div>
      ))}

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={formData.message}
          onChange={(event) => setFormData((prev) => ({ ...prev, message: event.target.value }))}
          className="w-full rounded-xl border border-slate-300 px-3 py-2 focus:border-brandBlue focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-brandOrange px-4 py-3 font-semibold text-white hover:bg-orange-600"
      >
        Submit Enquiry
      </button>
      <p className="text-sm text-slate-600">{status}</p>
    </form>
  );
}
