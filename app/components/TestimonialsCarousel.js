'use client';

import { testimonials } from './data';

function Stars({ count }) {
  return <p className="text-brandOrange">{'★'.repeat(count)}{'☆'.repeat(5 - count)}</p>;
}

export default function TestimonialsCarousel() {
  return (
    <div className="flex snap-x gap-4 overflow-x-auto pb-2">
      {testimonials.map((item, idx) => (
        <article key={idx} className="card min-w-[280px] snap-start sm:min-w-[360px]">
          <Stars count={item.rating} />
          <p className="mt-3 text-sm leading-6 text-slate-700">“{item.text}”</p>
          <p className="mt-4 text-sm font-semibold text-brandBlue">{item.name} · {item.area}</p>
        </article>
      ))}
    </div>
  );
}
