export function PortfolioSkeleton() {
  return (
    <div
      className="min-h-screen px-6 py-24 max-w-6xl mx-auto space-y-12"
      aria-busy="true"
      aria-label="Loading portfolio"
    >
      <div className="flex items-center justify-between">
        <div className="h-8 w-24 rounded-lg skeleton-shimmer" />
        <div className="hidden md:flex gap-4">
          <div className="h-8 w-20 rounded-lg skeleton-shimmer" />
          <div className="h-8 w-20 rounded-lg skeleton-shimmer" />
          <div className="h-8 w-20 rounded-lg skeleton-shimmer" />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 items-center pt-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="h-7 w-52 rounded-full skeleton-shimmer" />
          <div className="h-16 w-4/5 rounded-2xl skeleton-shimmer" />
          <div className="h-16 w-3/5 rounded-2xl skeleton-shimmer" />
          <div className="h-6 w-full max-w-lg rounded-lg skeleton-shimmer" />
          <div className="flex gap-4 pt-2">
            <div className="h-12 w-40 rounded-xl skeleton-shimmer" />
            <div className="h-12 w-44 rounded-xl skeleton-shimmer" />
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] max-w-sm mx-auto rounded-3xl skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
