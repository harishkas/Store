import { Metadata } from 'next';
import { SectionCTA } from '@/components/SectionCTA';
import { business, services } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Waterproofing Services Chennai',
  description:
    'Detailed waterproofing services in Chennai: terrace, bathroom, sump, overhead tank, crack repair and cool roof coating.'
};

export default function ServicesPage() {
  return (
    <section className="container-layout mt-14">
      <h1 className="section-title">Waterproofing Services in Chennai</h1>
      <p className="section-subtitle">Problem-focused solutions with long-term performance.</p>
      <div className="mt-8 space-y-6">
        {services.map((service) => (
          <article key={service.slug} className="rounded-2xl border border-slate-200 p-6 shadow-soft">
            <h2 className="text-2xl font-bold text-brandBlue">{service.title}</h2>
            <p className="mt-3 text-slate-700">
              <strong>Problem:</strong> {service.problem}
            </p>
            <p className="mt-2 text-slate-700">
              <strong>Solution:</strong> {service.solution}
            </p>
            <ul className="mt-3 list-inside list-disc text-slate-600">
              {service.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={business.telLink} className="rounded-full bg-brandOrange px-4 py-2 font-semibold text-white">
                Call Now
              </a>
              <a
                href={business.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brandBlue px-4 py-2 font-semibold text-brandBlue"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </article>
        ))}
      </div>
      <SectionCTA title="Book service consultation today" />
    </section>
  );
}
