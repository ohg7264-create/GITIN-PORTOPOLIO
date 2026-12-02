import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onNavigate: (targetId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (targetId: string) => {
    setMobileMenuOpen(false);
    onNavigate(targetId);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-10 pt-4 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div className="flex items-center justify-between gap-4 md:gap-8 rounded-full bg-[#FFF8F2]/92 backdrop-blur-md border border-[#111111]/12 px-5 py-2.5 shadow-[0_12px_36px_-12px_rgba(17,17,17,0.22)]">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('top');
            }}
            className="font-display font-bold text-sm sm:text-base tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] rounded-sm"
          >
            {PROFILE.shortBrand}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#111111]/80"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.targetId}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.targetId);
                }}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#111111] transition-colors after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#FF5500] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('kontak')}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-2 text-xs sm:text-sm font-semibold text-[#FFF8F2] hover:bg-[#FF5500] hover:text-[#111111] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F2]"
            >
              Hubungi Saya
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#111111]/8 text-[#111111] hover:bg-[#111111] hover:text-[#FFF8F2] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menu Seluler"
            className="mt-2 rounded-2xl bg-[#FFF8F2] border border-[#111111]/12 p-4 shadow-xl md:hidden flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.targetId}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.targetId);
                }}
                className="px-3 py-2.5 rounded-xl text-sm font-semibold text-[#111111] hover:bg-[#FF5500]/12 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('kontak')}
              className="mt-2 w-full rounded-full bg-[#111111] px-5 py-3 text-sm font-semibold text-[#FFF8F2] text-center cursor-pointer"
            >
              Hubungi Saya
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
