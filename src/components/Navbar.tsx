import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {MADRASAH_INFO} from '../data/madrasahData';
import {MadrasahLogo} from './MadrasahLogo';

const NAV_LINKS = [
  {href: '#departments', label: 'বিভাগসমূহ'},
  {href: '#schedule', label: 'ক্লাস সূচি'},
  {href: '#director', label: 'পরিচালক'},
  {href: '#admission', label: 'ভর্তি তথ্য'},
  {href: '#campus', label: 'ক্যাম্পাস'},
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:gap-4 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark with Logo Template Slot */}
        <a
          href="#"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.02em] text-primary-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-600 sm:text-xl lg:text-2xl"
        >
          <MadrasahLogo size="sm" variant="light" />
          <span>{MADRASAH_INFO.shortName}</span>
        </a>

        {/* Zone 2: 5 single-line text navigation links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden items-center md:flex md:gap-4 lg:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1.5 text-base font-semibold text-gray-700 transition-colors duration-150 hover:text-primary-700 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-primary-600 after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#admission-form"
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-[15px] font-semibold text-white shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] transition-colors duration-150 hover:bg-primary-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 sm:px-5 sm:text-base"
          >
            ভর্তি আবেদন
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-primary-50 hover:text-primary-800 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="মোবাইল নেভিগেশন"
          className="border-t border-gray-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-base font-semibold text-gray-800 transition-colors hover:bg-primary-50 hover:text-primary-800"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
