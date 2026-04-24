import { testimonials } from '../components/data';

export const metadata = {
  title: 'Customer Reviews Waterproofing Chennai',
  description: 'Read customer testimonials for Chennai terrace leakage repair and waterproofing services.'
};

export default function TestimonialsPage() {
  return (
    <section className="container-pad py-14">
      <h1 className="section-title">Trusted by Chennai Customers</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item, idx) => (
          <article key={idx} className="card">
            <p className="text-brandOrange">{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">“{item.text}”</p>
            <p className="mt-4 text-sm font-semibold text-brandBlue">{item.name} · {item.area}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
