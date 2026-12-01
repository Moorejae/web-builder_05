import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { href: '#treatments', label: 'Treatments' },
  { href: '#circuit', label: 'Thermal Circuit' },
  { href: '#rituals', label: 'Rituals' },
  { href: '#visit', label: 'Visit' },
] as const;

export function Header({ onReserveClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileReserve = () => {
    setMobileOpen(false);
    onReserveClick();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileOpen
          ? 'bg-[#F4F7F7]/92 backdrop-blur-md border-b border-[#DAE3E4]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 h-[68px] flex items-center justify-between gap-8">
        <a
          href="#top"
          className={`inline-flex items-center gap-2.5 font-display text-[19px] font-bold tracking-[-0.03em] text-[#181F1D] whitespace-nowrap shrink-0 transition-all duration-200 ${
            isScrolled || mobileOpen
              ? ''
              : 'bg-white/78 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-[0_4px_16px_rgba(24,35,33,0.07)]'
          }`}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[#181F1D] shrink-0"
          >
            <path
              d="M4 15.5C4 18.2614 7.58172 20.5 12 20.5C16.4183 20.5 20 18.2614 20 15.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <ellipse
              cx="12"
              cy="15"
              rx="8"
              ry="2.5"
              stroke="currentColor"
              strokeWidth="1.9"
            />
            <path
              d="M9 9.5C9 7.8 10.2 7.2 10.2 5.5M14.5 9.5C14.5 7.8 15.7 7.2 15.7 5.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
          <span>Maren</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-9 text-[14px] font-medium text-[#5A6765]"
        >
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors duration-150 underline-offset-4 hover:underline whitespace-nowrap shrink-0 ${
                idx === 0
                  ? 'text-[#181F1D] font-semibold'
                  : 'hover:text-[#181F1D]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="hidden sm:inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-[13px] font-semibold text-[#181F1D] bg-[#FFFFFF] hover:bg-[#FAFDFD] rounded-full shadow-[0_8px_24px_rgba(24,35,33,0.10)] border border-white/80 transition-transform duration-150 hover:-translate-y-[1px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Reserve Now</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#DF593B]" strokeWidth={2.2} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/90 border border-[#DAE3E4] text-[#181F1D] shadow-sm hover:bg-white transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#DAE3E4] bg-[#F4F7F7] px-6 py-5 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[15px] font-medium text-[#181F1D] border-b border-[#DAE3E4]/70 hover:text-[#DF593B] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileReserve}
              className="mt-4 w-full py-3.5 px-5 inline-flex items-center justify-center gap-2 text-[14px] font-semibold text-[#181F1D] bg-[#FFFFFF] rounded-full shadow-sm border border-[#DAE3E4] cursor-pointer"
            >
              <span>Reserve Now</span>
              <ArrowRight className="w-4 h-4 text-[#DF593B]" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
