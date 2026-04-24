'use client';

import { useEffect, useState } from 'react';
import { testimonials } from '@/lib/constants';

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const item = testimonials[index];

  return (
    <section className="container-layout mt-16">
      <h2 className="section-title">What Chennai Customers Say</h2>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-soft">
        <p className="text-lg leading-relaxed text-slate-700">“{item.message}”</p>
        <div className="mt-4 flex items-center gap-2 text-brandOrange">{'★'.repeat(item.rating)}</div>
        <p className="mt-3 font-semibold text-brandBlue">{item.name}</p>
        <p className="text-sm text-slate-500">{item.location}</p>
      </div>
    </section>
  );
}
