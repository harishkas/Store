import Link from 'next/link';
import { businessName, location, navLinks, phoneDisplay, services, tel } from './data';

export default function Footer() {
  return (
    <footer className="mt-16 bg-brandBlue text-white">
      <div className="container-pad grid gap-8 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold">{businessName}</h3>
          <p className="mt-3 text-sm text-blue-100">Permanent solution for leakage problems in Chennai.</p>
          <p className="mt-3 text-sm">
            Phone: <a href={tel} className="font-semibold text-white">{phoneDisplay}</a>
          </p>
          <p className="text-sm">Location: {location}</p>
        </div>
        <div>
          <h4 className="font-semibold">Services</h4>
          <ul className="mt-3 space-y-2 text-sm text-blue-100">
            {services.map((service) => (
              <li key={service.slug}>{service.name}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-blue-100">
            {navLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
