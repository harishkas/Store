'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bars3Icon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { business } from '@/lib/constants';

const navItems = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/gallery', 'Gallery'],
  ['/testimonials', 'Testimonials'],
  ['/contact', 'Contact']
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-layout flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-bold text-brandBlue">
          ShieldPro Waterproofing
        </Link>

        <button className="md:hidden" onClick={() => setOpen((prev) => !prev)} aria-label="Toggle menu">
          <Bars3Icon className="h-6 w-6" />
        </button>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium ${
                pathname === href ? 'text-brandOrange' : 'text-slate-700 hover:text-brandBlue'
              }`}
            >
              {label}
            </Link>
          ))}
          <a
            href={business.telLink}
            className="rounded-full bg-brandOrange px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Call Now
          </a>
        </nav>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <nav className="container-layout flex flex-col py-3">
            {navItems.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="py-2 text-sm font-medium text-slate-700"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
