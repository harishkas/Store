import Link from 'next/link';
import { Metadata } from 'next';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { SectionCTA } from '@/components/SectionCTA';
import { FaqSection } from '@/components/FaqSection';
import { LeadForm } from '@/components/LeadForm';
import { business, services } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Permanent Solution for Leakage Problems',
  description:
    'Get permanent solution for leakage problems in Chennai. Free inspection for terrace, bathroom, sump and tank waterproofing.'
};

const trustPoints = [
  '10+ years specialized waterproofing experience',
  'Trained technicians & branded materials',
  'Transparent pricing and work warranty',
  'Fast response across Chennai'
];

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-blue-50 to-orange-50 py-16">
        <div className="container-layout grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-brandBlue/10 px-4 py-1 text-sm font-semibold text-brandBlue">
              Waterproofing Chennai Specialists
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-brandBlue md:text-5xl">
              Permanent Solution for Leakage Problems
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Stop terrace seepage, bathroom leakage and wall dampness with expert site inspection and long-lasting treatment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={business.telLink} className="rounded-full bg-brandOrange px-6 py-3 font-semibold text-white">
                Call {business.phoneDisplay}
              </a>
              <a
                href={business.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brandBlue px-6 py-3 font-semibold text-brandBlue"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
          <LeadForm />
        </div>
      </section>

      <section className="container-layout mt-16">
        <h2 className="section-title">Our Waterproofing Services</h2>
        <p className="section-subtitle">Comprehensive leakage solutions for residential and commercial properties.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.slug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
              <h3 className="text-lg font-bold text-brandBlue">{service.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{service.problem}</p>
              <Link href="/services" className="mt-4 inline-block font-semibold text-brandOrange">
                Learn more →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <BeforeAfterSlider />

      <section className="container-layout mt-16 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="section-title">Why Choose Us</h2>
          <ul className="mt-6 space-y-3">
            {trustPoints.map((point) => (
              <li key={point} className="rounded-xl border border-slate-200 p-4 text-slate-700">
                ✅ {point}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="section-title">Our Process</h2>
          <div className="mt-6 space-y-4">
            {['Inspection & Leak Diagnosis', 'Surface Preparation & Waterproofing Work', 'Final Testing & Completion'].map(
              (step, index) => (
                <div key={step} className="rounded-xl bg-blue-50 p-4">
                  <p className="text-sm font-semibold text-brandOrange">Step {index + 1}</p>
                  <p className="font-semibold text-brandBlue">{step}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <TestimonialsCarousel />
      <FaqSection />
      <SectionCTA title="Need urgent leakage repair in Chennai?" />
    </>
  );
}
