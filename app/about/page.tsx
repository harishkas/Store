import { Metadata } from 'next';
import { SectionCTA } from '@/components/SectionCTA';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'About ShieldPro Waterproofing Chennai - experienced professionals delivering lasting leakage solutions.'
};

export default function AboutPage() {
  return (
    <section className="container-layout mt-14">
      <h1 className="section-title">About ShieldPro Waterproofing</h1>
      <p className="section-subtitle">Trusted waterproofing contractors in Chennai, Tamil Nadu.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-slate-700">
          <p>
            We are a Chennai-based waterproofing company helping homeowners and businesses eliminate leakage issues permanently.
          </p>
          <p>
            Our approach combines expert leak diagnosis, high-quality materials, and skilled execution to ensure durable protection.
          </p>
          <p>
            From terrace and bathroom waterproofing to crack repair and tank treatment, we deliver clean and timely projects.
          </p>
        </div>
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-sm text-slate-500">
          IMAGE PLACEHOLDER: Replace with your team / worksite photo in `public/images/about-team.jpg`.
        </div>
      </div>
      <SectionCTA title="Looking for reliable waterproofing experts?" />
    </section>
  );
}
