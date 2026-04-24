import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingActions } from '@/components/FloatingActions';
import { business } from '@/lib/constants';

export const metadata: Metadata = {
  metadataBase: new URL('https://example-waterproofing.vercel.app'),
  title: {
    default: 'Waterproofing Chennai | Terrace & Bathroom Leakage Repair',
    template: '%s | ShieldPro Waterproofing Chennai'
  },
  description:
    'Waterproofing Chennai experts for terrace leakage repair, bathroom waterproofing, crack repair, sump and tank waterproofing. Call +91 91235 26841.',
  keywords: [
    'waterproofing Chennai',
    'terrace leakage repair Chennai',
    'bathroom waterproofing Chennai'
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    areaServed: 'Chennai',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chennai',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN'
    },
    telephone: business.phoneDisplay,
    url: 'https://example-waterproofing.vercel.app'
  };

  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
