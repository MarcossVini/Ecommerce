'use client';

export function ProductsSkeleton(): React.ReactNode {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card animate-pulse"
        >
          <div className="aspect-[4/3] bg-slate-200" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-3/4 rounded-lg bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-100" />
            <div className="h-4 w-5/6 rounded bg-slate-100" />
            <div className="flex justify-between pt-2">
              <div className="h-8 w-24 rounded-lg bg-slate-200" />
              <div className="h-4 w-12 rounded bg-slate-100" />
            </div>
            <div className="h-11 rounded-xl bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
