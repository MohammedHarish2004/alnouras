import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function EquipmentCard({ equipment }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-[#315B9A] hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F6F9]">
        <img
          src={equipment.image}
          alt={equipment.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-[#0B1D36]/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
          {equipment.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-[#0B1D36]">{equipment.name}</h3>
            {equipment.capacity && (
              <span className="rounded-full bg-[#F4F6F9] px-3 py-1 text-xs font-bold text-[#315B9A]">
                {equipment.capacity}
              </span>
            )}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#17191D]/80">
            {equipment.description}
          </p>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#315B9A] transition-colors hover:text-[#0B1D36]"
          >
            Request Equipment Availability
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
