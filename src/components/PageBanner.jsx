import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { FadeUp } from './Motion';

export default function PageBanner({ eyebrow, title, description, breadcrumb }) {
  return (
    <section className="relative overflow-hidden bg-[#0B1D36] text-white">
      {/* Subtle architectural grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto container px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <FadeUp immediate y={18} duration={0.5}>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-white">{breadcrumb || title}</span>
          </nav>

          {eyebrow && (
            <p className="text-xs font-bold tracking-[0.14em] text-[#7DA6E0] uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </p>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
