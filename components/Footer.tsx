import Link from 'next/link';
import { business, services } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="mt-16 bg-brandBlue text-white">
      <div className="container-layout grid gap-10 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-bold">{business.name}</h3>
          <p className="mt-3 text-sm text-blue-100">
            Permanent leakage solutions for homes and commercial buildings across Chennai.
          </p>
          <p className="mt-3 text-sm">📍 {business.location}</p>
          <p className="mt-2 text-sm">📞 {business.phoneDisplay}</p>
        </div>
        <div>
          <h3 className="font-semibold">Services</h3>
          <ul className="mt-3 space-y-2 text-sm text-blue-100">
            {services.map((service) => (
              <li key={service.slug}>{service.title}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-blue-100">
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
            <a href={business.whatsappLink}>WhatsApp Enquiry</a>
            <a href={business.telLink}>Call {business.phoneDisplay}</a>
          </div>
        </div>
      </div>
      <div className="border-t border-blue-700 py-4 text-center text-xs text-blue-100">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </div>
    </footer>
  );
}
