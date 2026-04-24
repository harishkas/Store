'use client';

import Link from 'next/link';
import { Bars3Icon, PhoneIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { businessName, navLinks, phoneDisplay, tel } from './data';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-pad flex h-16 items-center justify-between gap-3">
        <Link href="/" className="text-sm font-extrabold text-brandBlue sm:text-base">
          {businessName}
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-semibold md:flex">
          {navLinks.map(([label, href]) => (
            <Link key={href} href={href} className="text-slate-700 transition hover:text-brandBlue">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={tel} className="hidden items-center gap-1 rounded-full bg-brandOrange px-4 py-2 text-sm font-semibold text-white md:inline-flex">
            <PhoneIcon className="h-4 w-4" /> {phoneDisplay}
          </a>
          <button onClick={() => setOpen((v) => !v)} className="rounded-lg border p-2 md:hidden" aria-label="Toggle menu">
            {open ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white md:hidden">
          <div className="container-pad grid gap-2 py-3 text-sm font-medium">
            {navLinks.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-md px-2 py-2 text-slate-700 hover:bg-slate-100" onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <a href={tel} className="mt-1 rounded-md bg-brandOrange px-3 py-2 text-center font-semibold text-white">
              Call {phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
