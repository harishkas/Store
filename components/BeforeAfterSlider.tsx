'use client';

import { useState } from 'react';

export function BeforeAfterSlider() {
  const [value, setValue] = useState(50);

  return (
    <section className="container-layout mt-16">
      <h2 className="section-title">Before / After Results</h2>
      <p className="section-subtitle">Example placeholder image — replace with your actual project photos.</p>
      <div className="relative mt-6 h-72 overflow-hidden rounded-2xl shadow-soft md:h-96">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80"
          alt="After waterproofing"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${value}%` }}>
          <img
            src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80"
            alt="Before waterproofing"
            className="h-full w-full object-cover"
          />
        </div>
        <div
          className="absolute inset-y-0 w-1 bg-white"
          style={{ left: `calc(${value}% - 2px)` }}
          aria-hidden="true"
        />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        className="mt-4 w-full accent-brandOrange"
        aria-label="Before after slider"
      />
    </section>
  );
}
