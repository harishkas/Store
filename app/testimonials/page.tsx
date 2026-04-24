import { Metadata } from 'next';
import { testimonials } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Customer Testimonials',
  description: 'Read verified customer testimonials for waterproofing and leakage repair services in Chennai.'
};

export default function TestimonialsPage() {
  return (
    <section className="container-layout mt-14">
      <h1 className="section-title">Customer Testimonials</h1>
      <p className="section-subtitle">Real feedback from Chennai homeowners and property managers.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((review) => (
          <article key={review.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <p className="text-brandOrange">{'★'.repeat(review.rating)}</p>
            <p className="mt-3 text-slate-700">“{review.message}”</p>
            <p className="mt-4 font-semibold text-brandBlue">{review.name}</p>
            <p className="text-sm text-slate-500">{review.location}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
