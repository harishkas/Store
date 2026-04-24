'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';

const galleryItems = [
  { src: '/images/placeholder-before-1.svg', title: 'Terrace Crack Zone', tag: 'Before', category: 'Terrace' },
  { src: '/images/placeholder-after-1.svg', title: 'Terrace Waterproofed', tag: 'After', category: 'Terrace' },
  { src: '/images/placeholder-before-2.svg', title: 'Bathroom Leak Spot', tag: 'Before', category: 'Bathroom' },
  { src: '/images/placeholder-after-2.svg', title: 'Bathroom Sealed', tag: 'After', category: 'Bathroom' },
  { src: '/images/placeholder-before-3.svg', title: 'Tank Crack Before', tag: 'Before', category: 'Tank' },
  { src: '/images/placeholder-after-3.svg', title: 'Tank Coating Done', tag: 'After', category: 'Tank' }
];

const categories = ['All', 'Terrace', 'Bathroom', 'Tank'];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeImage, setActiveImage] = useState(null);

  const items = useMemo(
    () => (activeCategory === 'All' ? galleryItems : galleryItems.filter((img) => img.category === activeCategory)),
    [activeCategory]
  );

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${activeCategory === cat ? 'bg-brandBlue text-white' : 'bg-white text-brandBlue'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((img) => (
          <button
            key={img.src + img.title}
            onClick={() => setActiveImage(img)}
            className="group relative overflow-hidden rounded-2xl bg-white shadow-soft"
          >
            <Image src={img.src} alt={img.title} width={500} height={350} className="h-64 w-full object-cover transition group-hover:scale-105" />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brandBlue">{img.tag}</span>
            <span className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">{img.category}</span>
            <p className="absolute bottom-0 w-full bg-black/55 px-3 py-2 text-left text-sm text-white">{img.title}</p>
          </button>
        ))}
      </div>

      {activeImage && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4" onClick={() => setActiveImage(null)}>
          <div className="max-w-4xl overflow-hidden rounded-xl bg-white">
            <Image src={activeImage.src} alt={activeImage.title} width={1200} height={800} className="h-auto w-full object-cover" />
            <p className="p-3 font-semibold text-brandBlue">{activeImage.title} · {activeImage.tag} · {activeImage.category}</p>
          </div>
        </div>
      )}
    </>
  );
}
