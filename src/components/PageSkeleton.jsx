/**
 * Full-page skeleton fallback displayed while lazy route chunks load.
 */
export default function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading page content">
      {/* Banner Skeleton */}
      <div className="bg-[#0B1D36] py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-pulse space-y-4">
            <div className="h-3 w-36 rounded-full bg-white/20" />
            <div className="h-10 w-3/4 rounded-xl bg-white/20" />
            <div className="h-4 w-full rounded-lg bg-white/15" />
            <div className="h-4 w-2/3 rounded-lg bg-white/15" />
          </div>
        </div>
      </div>

      {/* Content Cards Skeleton */}
      <div className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 animate-pulse space-y-3 border-b border-slate-200 pb-6">
            <div className="h-3 w-28 rounded-full bg-slate-300" />
            <div className="h-8 w-72 rounded-xl bg-slate-300" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-slate-200" />
                <div className="mt-5 animate-pulse space-y-3">
                  <div className="h-5 w-2/3 rounded-lg bg-slate-200" />
                  <div className="h-3.5 w-full rounded-lg bg-slate-200" />
                  <div className="h-3.5 w-5/6 rounded-lg bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
