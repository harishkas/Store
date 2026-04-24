import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import { businessName } from './components/data';

export const metadata = {
  metadataBase: new URL('https://example-waterproofing.vercel.app'),
  title: {
    default: `Best Waterproofing Chennai | ${businessName}`,
    template: `%s | ${businessName}`
  },
  description:
    'Permanent solution for leakage problems in Chennai. Terrace waterproofing, bathroom waterproofing, tank leakage repair, and crack treatment by expert applicators.',
  keywords: [
    'waterproofing Chennai',
    'terrace leakage repair Chennai',
    'bathroom waterproofing Chennai'
  ],
  openGraph: {
    title: `Waterproofing Chennai | ${businessName}`,
    description: 'High-conversion waterproofing website for Chennai homeowners and property managers.',
    type: 'website'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
