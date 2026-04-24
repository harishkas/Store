import Link from 'next/link';
import { CheckBadgeIcon, ShieldCheckIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/solid';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import EnquiryForm from './components/EnquiryForm';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import {
  businessName,
  faqs,
  location,
  phoneDisplay,
  phoneRaw,
  processSteps,
  services,
  tel,
  trustPoints,
  whatsapp
} from './components/data';

export const metadata = {
  title: 'Permanent Solution for Leakage Problems',
  description:
    'Get waterproofing Chennai services for terrace, bathroom, tank, and crack leakage repair. Call or WhatsApp now for a free inspection.'
};

export default function HomePage() {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: businessName,
    telephone: `+91 ${phoneRaw}`,
    areaServed: 'Chennai',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN'
    },
    url: 'https://example-waterproofing.vercel.app'
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      <section className="bg-gradient-to-br from-brandBlue to-blue-700 py-16 text-white">
        <div className="container-pad grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-semibold">
              Chennai Trusted Leakage Repair Team
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Permanent Solution for Leakage Problems
            </h1>
            <p className="mt-4 max-w-xl text-blue-100">
              We solve terrace seepage, bathroom leaks, tank cracks, and wall dampness with proven waterproofing systems.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={tel} className="rounded-xl bg-brandOrange px-6 py-3 font-bold text-white">Call {phoneDisplay}</a>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-xl bg-white px-6 py-3 font-bold text-brandBlue">WhatsApp Now</a>
            </div>
            <p className="mt-4 text-sm text-blue-100">Service Location: {location}</p>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <section className="container-pad py-14">
        <h2 className="section-title">Our Waterproofing Services</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.slug} className="card">
              <p className="text-2xl">{service.icon}</p>
              <h3 className="mt-2 text-lg font-bold text-brandBlue">{service.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{service.problem}</p>
              <Link href="/services" className="mt-4 inline-block font-semibold text-brandOrange">View Service Details →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container-pad py-8">
        <h2 className="section-title">Before / After Waterproofing Results</h2>
        <div className="mt-6">
          <BeforeAfterSlider />
        </div>
      </section>

      <section className="container-pad py-10">
        <h2 className="section-title">Why Homeowners Choose Us</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {trustPoints.map((point) => (
            <div key={point} className="card flex items-start gap-3">
              <CheckBadgeIcon className="mt-0.5 h-6 w-6 shrink-0 text-brandOrange" />
              <p className="text-sm">{point}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-pad py-10">
        <h2 className="section-title">Simple 3-Step Process</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {processSteps.map((item, idx) => (
            <article key={item.title} className="card">
              <p className="text-sm font-bold text-brandOrange">Step {idx + 1}</p>
              <h3 className="mt-1 text-xl font-bold text-brandBlue">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-pad py-10">
        <h2 className="section-title">Real Customer Reviews</h2>
        <div className="mt-6">
          <TestimonialsCarousel />
        </div>
      </section>

      <section className="container-pad py-10">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="card">
              <summary className="cursor-pointer font-semibold text-brandBlue">{faq.q}</summary>
              <p className="mt-3 text-sm text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-pad py-10">
        <h2 className="section-title">Serving All Across Chennai</h2>
        <div className="mt-6 overflow-hidden rounded-2xl shadow-soft">
          <iframe
            title="Chennai map"
            src="https://www.google.com/maps?q=Chennai%2C%20Tamil%20Nadu&output=embed"
            className="h-80 w-full border-0"
            loading="lazy"
          />
        </div>
      </section>

      <section className="bg-brandBlue py-14 text-white">
        <div className="container-pad text-center">
          <div className="mx-auto flex max-w-3xl flex-col items-center">
            <ShieldCheckIcon className="h-10 w-10 text-brandOrange" />
            <h2 className="mt-3 text-3xl font-extrabold">Book Your Free Leakage Inspection Today</h2>
            <p className="mt-2 text-blue-100">Call or WhatsApp now and get a fast, practical waterproofing solution.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={tel} className="rounded-lg bg-brandOrange px-6 py-3 font-bold text-white">Call {phoneDisplay}</a>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-lg bg-white px-6 py-3 font-bold text-brandBlue">WhatsApp Enquiry</a>
              <Link href="/contact" className="rounded-lg border border-white px-6 py-3 font-bold text-white">
                Contact Form
              </Link>
            </div>
            <div className="mt-5 flex items-center gap-2 text-sm text-blue-100">
              <WrenchScrewdriverIcon className="h-4 w-4" /> Chennai-focused waterproofing specialists
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
