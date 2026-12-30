import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import dubaiBg from '../assets/dubai.jpg';
import { FadeUp } from './Motion';

export default function CTASection({
  eyebrow = 'Get In Touch With Us',
  heading = 'Ready to streamline your waste management operations?',
  description = 'Whether you operate a commercial facility, industrial plant, construction site, healthcare clinic, or residential complex, we deliver safe and Dubai Municipality approved waste solutions.',
  buttonLabel = 'Contact Us Today',
  buttonTo = '/contact',
  secondaryButtonLabel = 'Explore Our Services',
  secondaryButtonTo = '/services',
  backgroundImage = dubaiBg,
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0B1D36] text-white">
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1D36]/92 via-[#0B1D36]/75 to-[#0B1D36]/45"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative z-10 mx-auto container px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <FadeUp y={26} duration={0.95}>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-white/80" aria-hidden="true" />
              <p className="text-xs font-bold tracking-[0.16em] text-slate-200 uppercase">
                {eyebrow}
              </p>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {heading}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={buttonTo}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C8232C] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#A31B22]"
              >
                {buttonLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {secondaryButtonLabel && secondaryButtonTo && (
                <Link
                  to={secondaryButtonTo}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C8232C] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#A31B22]"
                >
                  {secondaryButtonLabel}
                </Link>
              )}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
