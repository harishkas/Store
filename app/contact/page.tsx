import { Metadata } from 'next';
import { LeadForm } from '@/components/LeadForm';
import { business } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact Waterproofing Chennai',
  description: 'Contact ShieldPro Waterproofing Chennai for free leak inspection and quick service booking.'
};

export default function ContactPage() {
  return (
    <section className="container-layout mt-14">
      <h1 className="section-title">Contact Us</h1>
      <p className="section-subtitle">Call or WhatsApp us for immediate support in Chennai.</p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-brandBlue">Business Contact</h2>
          <p>📞 {business.phoneDisplay}</p>
          <p>📍 {business.location}</p>
          <p>✉️ {business.email}</p>
          <a
            href={business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-green-500 px-5 py-2 font-semibold text-white"
          >
            Chat on WhatsApp
          </a>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
            <iframe
              title="Chennai Location"
              src="https://www.google.com/maps?q=Chennai,+Tamil+Nadu,+India&output=embed"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
