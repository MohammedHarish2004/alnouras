import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import wlogo from '../assets/wlogo.png';
import { WhatsAppIcon } from './WhatsAppButton';
import { getPhonePairs, getWhatsAppDetails } from '../utils/whatsapp';
import services from '../data/services.json';
import siteConfig from '../data/siteConfig.json';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Who Are We', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Equipments', to: '/equipments' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const { contactPlaceholders } = siteConfig;
  const phonePairs = getPhonePairs(contactPlaceholders.phone);
  const whatsapp = getWhatsAppDetails(contactPlaceholders.whatsapp);

  return (
    <footer className="bg-[#0B1D36] text-white">
      <div className="mx-auto container px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Intro */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-xl  focus:outline-none"
              aria-label="Al Nouras Waste Collection and Transporting LLC Home"
            >
              <img
                src={wlogo}
                alt="Al Nouras Waste Collection & Transporting LLC"
                className="h-12 w-auto object-contain sm:h-20"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Over 30 years of Dubai Municipality approved and ISO certified waste collection &amp; transporting across Dubai—powered by 70+ vehicles, 200+ staff, and 24/7 support.
            </p>

            {/* Social Placeholders */}
            {/* <div className="mt-6 flex items-center gap-3" aria-label="Social media channels">
              <a
                href="#social-linkedin"
                onClick={(e) => e.preventDefault()}
                aria-label="LinkedIn (Placeholder)"
                title="LinkedIn (Configurable Placeholder)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-[#315B9A] hover:bg-[#315B9A] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href="#social-website"
                onClick={(e) => e.preventDefault()}
                aria-label="Corporate Website (Placeholder)"
                title="Website Link (Configurable Placeholder)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-[#315B9A] hover:bg-[#315B9A] hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="#social-share"
                onClick={(e) => e.preventDefault()}
                aria-label="Social Media Profile (Placeholder)"
                title="Social Profile (Configurable Placeholder)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-[#315B9A] hover:bg-[#315B9A] hover:text-white"
              >
                <Share2 className="h-4 w-4" />
              </a>
            </div> */}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.12em] text-slate-300 uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.12em] text-slate-300 uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.12em] text-slate-300 uppercase">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#315B9A]" aria-hidden="true" />
                <span>{contactPlaceholders.address}</span>
              </li>
              {phonePairs.map((pair, pairIdx) => (
                <li key={pairIdx} className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#315B9A]" aria-hidden="true" />
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {pair.map((item, idx) => (
                      <span key={item.label} className="inline-flex items-center gap-2">
                        {idx > 0 && <span className="text-slate-500">/</span>}
                        <a
                          href={item.href}
                          className="whitespace-nowrap transition-colors hover:text-white"
                        >
                          {item.label}
                        </a>
                      </span>
                    ))}
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href={whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all transition-colors hover:text-white"
                >
                  {whatsapp.display}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#315B9A]" aria-hidden="true" />
                <a
                  href={contactPlaceholders.emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {contactPlaceholders.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#081528]">
        <div className="mx-auto flex container flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {CURRENT_YEAR} {siteConfig.fullLegalName}. All rights reserved.
          </p>
          <p>
            Developed by{' '}
            <a
              href="https://bright-uae.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white transition-colors hover:text-[#9EC1F5]"
            >
              Bright Solution Computer
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
