import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import dubaiBg from '../assets/dubai.jpg';
import { FadeUp } from './Motion';

export default function PageBanner({ eyebrow, title, description, breadcrumb }) {
  return (
    <section className="relative overflow-hidden bg-[#0B1D36] text-white">
      <img
        src={dubaiBg}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B1D36]/90 via-[#0B1D36]/70 to-[#0B1D36]/45"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto container px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <FadeUp immediate y={20} duration={0.8}>
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="text-white">{breadcrumb || title}</span>
          </nav>

          {eyebrow && (
            <p className="text-xs font-bold tracking-[0.14em] text-[#F87171] uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {description}
            </p>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
