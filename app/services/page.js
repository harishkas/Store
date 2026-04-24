import { services, tel, whatsapp } from '../components/data';

export const metadata = {
  title: 'Waterproofing Services Chennai',
  description:
    'Explore terrace, bathroom, sump, overhead tank waterproofing, crack repair, and cool roof coating services in Chennai.'
};

export default function ServicesPage() {
  return (
    <section className="container-pad py-14">
      <h1 className="section-title">Detailed Waterproofing Services</h1>
      <p className="mt-3 text-slate-600">Problem-focused and result-driven solutions for Chennai properties.</p>

      <div className="mt-8 space-y-6">
        {services.map((service) => (
          <article key={service.slug} className="card">
            <h2 className="text-2xl font-bold text-brandBlue">{service.icon} {service.name}</h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <div>
                <p className="font-semibold text-brandOrange">Problem</p>
                <p className="mt-1 text-sm text-slate-600">{service.problem}</p>
              </div>
              <div>
                <p className="font-semibold text-brandOrange">Solution</p>
                <p className="mt-1 text-sm text-slate-600">{service.solution}</p>
              </div>
            </div>
            <h3 className="mt-4 font-semibold text-brandBlue">Benefits</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {service.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={tel} className="rounded-lg bg-brandOrange px-5 py-2 font-semibold text-white">Call Now</a>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-lg border border-brandBlue px-5 py-2 font-semibold text-brandBlue">WhatsApp</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
