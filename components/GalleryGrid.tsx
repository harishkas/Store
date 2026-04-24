'use client';

import { useState } from 'react';

const items = [
  { category: 'Terrace', type: 'Before', image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1000&q=80' },
  { category: 'Terrace', type: 'After', image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1000&q=80' },
  { category: 'Bathroom', type: 'Before', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80' },
  { category: 'Bathroom', type: 'After', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80' },
  { category: 'Tank', type: 'Before', image: 'https://images.unsplash.com/photo-1523419409543-199f87f8a2fb?auto=format&fit=crop&w=1000&q=80' },
  { category: 'Tank', type: 'After', image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1000&q=80' }
];

export function GalleryGrid() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <>
      <section className="container-layout mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={`${item.category}-${item.type}-${item.image}`}
            className="group relative overflow-hidden rounded-2xl"
            onClick={() => setActive(item.image)}
          >
            <img src={item.image} alt={`${item.category} ${item.type}`} className="h-64 w-full object-cover transition group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-3 text-left text-white">
              <p className="text-sm font-semibold">{item.category}</p>
              <span className="inline-block rounded bg-brandOrange px-2 py-0.5 text-xs">{item.type}</span>
            </div>
          </button>
        ))}
      </section>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="button"
          tabIndex={0}
          onClick={() => setActive(null)}
          onKeyDown={(event) => event.key === 'Escape' && setActive(null)}
        >
          <img src={active} alt="Gallery preview" className="max-h-[85vh] w-auto rounded-xl" />
        </div>
      )}
    </>
  );
}
