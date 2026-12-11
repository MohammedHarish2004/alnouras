import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FadeUp } from './Motion';

export default function CTASection({
  heading = 'Looking for Reliable Waste Management Solutions?',
  description = 'Get in touch with our team to discuss your waste collection and transportation requirements.',
  buttonLabel = 'Contact Us',
  buttonTo = '/contact',
}) {
  return (
    <section className="bg-[#0B1D36] text-white">
      <div className="mx-auto container px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <FadeUp y={22}>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#7DA6E0] uppercase">
                Partner With Al Nouras
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {description}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to={buttonTo}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#0B1D36] transition-colors hover:bg-[#315B9A] hover:text-white"
              >
                {buttonLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
