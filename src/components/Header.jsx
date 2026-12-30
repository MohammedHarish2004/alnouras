import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Who Are We', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Equipments', to: '/equipments' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Header() {
  const [openPath, setOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 border-b border-slate-200 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="mx-auto flex container items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          to="/"
          className="inline-flex items-center focus:outline-none"
          aria-label="Al Nouras Waste Collection and Transporting LLC Home"
        >
          <img
            src={logo}
            alt="Al Nouras Waste Collection & Transporting LLC"
            className="h-14 w-auto object-contain sm:h-12 lg:h-20"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 text-sm font-semibold transition-colors rounded-lg ${
                  isActive
                    ? 'text-[#0B1D36] bg-[#F4F6F9]'
                    : 'text-[#17191D]/80 hover:text-[#0B1D36] hover:bg-[#F4F6F9]/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+97143331606"

            className="hidden items-center gap-2 rounded-xl bg-[#C8232C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A31B22] sm:inline-flex"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-[#0B1D36] transition-colors hover:bg-[#F4F6F9] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex container flex-col space-y-1 px-4 py-4 sm:px-6"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0B1D36] text-white'
                      : 'text-[#0B1D36] hover:bg-[#F4F6F9]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <a
                href="tel:+97143331606"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C8232C] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A31B22]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
