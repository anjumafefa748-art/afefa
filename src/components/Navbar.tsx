import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BOUTIQUE_INFO} from '../data/boutique';

interface NavbarProps {
  onBookAppointment: () => void;
  onNavigateNewArrivals: () => void;
}

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Collection', href: '#collection'},
  {label: 'New Arrivals', href: '#collection', isNewArrivals: true},
  {label: 'About Us', href: '#about'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar({onBookAppointment, onNavigateNewArrivals}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isNewArrivals?: boolean
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isNewArrivals) {
      onNavigateNewArrivals();
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#DFD2C0]/80 py-3.5 text-[#1F1A17]'
            : 'bg-gradient-to-b from-[#1A1512]/60 to-transparent py-5 text-[#FAF7F2]'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="font-serif text-2xl md:text-[26px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            {BOUTIQUE_INFO.brandName}
          </a>

          {/* Zone 2: Clean Single-line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.08em]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) =>
                  handleLinkClick(e, item.href, item.isNewArrivals)
                }
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                  scrolled
                    ? 'text-[#3A322C] hover:text-[#1F1A17] after:bg-[#7A5F38]'
                    : 'text-[#FAF7F2]/90 hover:text-white after:bg-[#CBB082]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookAppointment}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[12px] tracking-[0.14em] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                scrolled
                  ? 'border border-[#1F1A17] bg-[#1F1A17] text-[#FAF7F2] hover:bg-[#7A5F38] hover:border-[#7A5F38]'
                  : 'border border-[#FAF7F2]/80 bg-[#1F1A17]/25 backdrop-blur-sm text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#1F1A17]'
              }`}
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-75 cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-[#1F1A17]/55 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute right-0 top-0 bottom-0 flex w-full max-w-xs flex-col bg-[#FAF7F2] px-7 py-6 text-[#1F1A17] shadow-2xl animate-modal-enter">
            <div className="flex items-center justify-between border-b border-[#DFD2C0] pb-5">
              <span className="font-serif text-2xl tracking-[0.06em]">
                {BOUTIQUE_INFO.brandName}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center text-[#4E453E] hover:text-[#1F1A17] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col divide-y divide-[#EBE1D2]">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) =>
                    handleLinkClick(e, item.href, item.isNewArrivals)
                  }
                  className="py-4 font-serif text-2xl tracking-[0.03em] text-[#1F1A17] transition-colors hover:text-[#7A5F38]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-8 border-t border-[#DFD2C0]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookAppointment();
                }}
                className="w-full py-3.5 px-6 bg-[#1F1A17] text-[#FAF7F2] text-xs tracking-[0.16em] font-medium transition-colors hover:bg-[#7A5F38] cursor-pointer"
              >
                Book Appointment
              </button>
              <p className="mt-4 text-xs text-[#6E635A] leading-relaxed">
                {BOUTIQUE_INFO.address}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
