import { businessName } from '../components/data';

export const metadata = {
  title: 'About Waterproofing Company in Chennai',
  description:
    'Know more about our Chennai waterproofing team, process, quality standards, and long-term leakage prevention approach.'
};

export default function AboutPage() {
  return (
    <section className="container-pad py-14">
      <h1 className="section-title">About {businessName}</h1>
      <div className="mt-6 card space-y-4 leading-7 text-slate-700">
        <p>
          We are a dedicated waterproofing company focused on solving leakage issues in Chennai homes, apartments,
          villas, and small commercial properties.
        </p>
        <p>
          Our team uses a diagnosis-first method: we identify the true leakage source, suggest the right treatment,
          and execute with quality-controlled materials suited for Chennai weather.
        </p>
        <p>
          We prioritize clean execution, transparent pricing, and practical long-term results—not temporary patchwork.
        </p>
      </div>
    </section>
  );
}
