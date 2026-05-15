import { cn } from "../../utils/cn";

export function Skeleton({ className, variant = "rect", ...props }) {
  const variants = {
    rect: "rounded-lg",
    circle: "rounded-full",
    text: "rounded h-4 w-full",
  };

  return (
    <div
      className={cn("animate-shimmer", variants[variant], className)}
      {...props}
    />
  );
}

export function CardSkeleton({ className }) {
  return (
    <div className={cn("bg-white rounded-lg border border-gray-100 p-6 space-y-4", className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-7 w-16" />
        </div>
        <Skeleton variant="rect" className="w-11 h-11 rounded-lg" />
      </div>
      <div className="flex items-center gap-2 pt-2">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}

export function ChartSkeleton({ className }) {
  return (
    <div className={cn("bg-white rounded-lg border border-gray-100 p-5 space-y-4", className)}>
      <Skeleton className="h-5 w-40" />
      <div className="flex items-end gap-2 h-[250px] pt-4">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="flex-1 flex flex-col justify-end">
            <Skeleton
              className="w-full rounded-t-md"
              style={{ height: `${(i * 13 + 37) % 60 + 30}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 4, className }) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex gap-4 pb-2 border-b border-gray-100">
        {[...Array(cols)].map((_, i) => (
          <Skeleton key={i} className="h-3 flex-1" />
        ))}
      </div>
      {[...Array(rows)].map((_, r) => (
        <div key={r} className="flex gap-4 py-2">
          {[...Array(cols)].map((_, c) => (
            <Skeleton key={c} className="h-4 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}
