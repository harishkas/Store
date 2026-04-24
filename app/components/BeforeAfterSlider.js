'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);

  return (
    <div className="card">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl">
        <Image
          src="/images/placeholder-before-1.svg"
          alt="Before waterproofing"
          width={1200}
          height={800}
          className="h-auto w-full"
        />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
          <Image
            src="/images/placeholder-after-1.svg"
            alt="After waterproofing"
            width={1200}
            height={800}
            className="h-auto w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${position}%` }}>
          <div className="h-full w-1 bg-brandOrange" />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">BEFORE</span>
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">AFTER</span>
      </div>
      <label className="mt-4 block text-sm font-medium text-slate-700">
        Slide to compare
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="mt-2 w-full"
        />
      </label>
      <p className="mt-2 text-xs text-slate-500">Replace images in <code>/public/images</code> with real before/after project photos.</p>
    </div>
  );
}
