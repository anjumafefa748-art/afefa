import {Facebook, Instagram, MessageCircle, Phone} from 'lucide-react';
import {BOUTIQUE_INFO} from '../data/boutique';
import {buildTelUrl, buildWhatsAppUrl} from '../utils/whatsapp';

const FOOTER_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Collection', href: '#collection'},
  {label: 'About Us', href: '#about'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Contact', href: '#contact'},
];

export function Footer() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#1F1A17] text-[#F4EFE6]">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#3D342E]">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => scrollTo(e, '#home')}
              className="inline-block font-serif text-3xl tracking-[0.06em] text-white"
            >
              {BOUTIQUE_INFO.brandName}
            </a>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#CFC4B8]">
              Timeless luxury wedding dresses, bespoke bridal couture, and
              private styling experiences crafted for your most cherished
              celebration.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BOUTIQUE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#4E443D] text-[#E6D3B3] transition-colors hover:border-[#CBB082] hover:text-white"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={BOUTIQUE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#4E443D] text-[#E6D3B3] transition-colors hover:border-[#CBB082] hover:text-white"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#4E443D] text-[#E6D3B3] transition-colors hover:border-[#CBB082] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] tracking-[0.2em] text-[#CBB082]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-[14px] text-[#CFC4B8] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Boutique Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] tracking-[0.2em] text-[#CBB082]">
              Boutique
            </h3>
            <p className="mt-5 text-[14px] leading-relaxed text-[#CFC4B8]">
              {BOUTIQUE_INFO.address}
            </p>
            <a
              href={buildTelUrl()}
              className="mt-4 inline-flex items-center gap-2 text-[14px] text-[#F4EFE6] tabular-nums transition-colors hover:text-[#CBB082]"
            >
              <Phone className="h-3.5 w-3.5 text-[#CBB082]" strokeWidth={1.6} />
              <span>{BOUTIQUE_INFO.phoneDisplay}</span>
            </a>
            <p className="mt-2 text-[12px] text-[#A89C90]">
              {BOUTIQUE_INFO.hours}
            </p>
            <p className="mt-1 text-[12px] text-[#A89C90]">
              All prices displayed in Indian Rupees (₹)
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#A89C90]">
          <p>
            © {new Date().getFullYear()} {BOUTIQUE_INFO.brandName}. All rights
            reserved.
          </p>
          <p>Chandrayangutta · Hyderabad, Telangana</p>
        </div>
      </div>
    </footer>
  );
}
