import { Skeleton } from "@/components/ui/shadcn";

/**
 * Skeleton shown while an admin route's server component resolves.
 * Mirrors the page content area (header + stat cards + table) so the
 * layout doesn't jump when real content streams in.
 */
export default function AdminLoading() {
  return (
    <div className="space-y-6">
      {/* Page header skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-80" />
      </div>

      {/* Stat cards row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-xl" />
        ))}
      </div>

      {/* Content row: chart + side card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Skeleton className="h-80 rounded-xl lg:col-span-2" />
        <Skeleton className="h-80 rounded-xl" />
      </div>

      {/* Table skeleton */}
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}
