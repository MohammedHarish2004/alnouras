import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from '../utils/iconMap';

export default function ServiceCard({ service }) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#315B9A] hover:shadow-md">
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F6F9] text-[#0B1D36] transition-colors group-hover:bg-[#0B1D36] group-hover:text-white">
          <DynamicIcon name={service.icon} className="h-6 w-6" />
        </div>

        <h3 className="mt-5 text-xl font-bold leading-snug text-[#0B1D36]">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#17191D]/80">
          {service.description}
        </p>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4">
        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#315B9A] transition-colors group-hover:text-[#0B1D36]"
        >
          Learn More
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
