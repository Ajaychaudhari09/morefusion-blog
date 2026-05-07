import { cn } from "@/lib/utils";

export default function BlogCardSkeleton() {
  return (
    <div className="group h-full flex flex-col neumorphism rounded-[2.5rem] p-4 bg-white/50 animate-pulse">
      {/* Image Skeleton */}
      <div className="relative aspect-video w-full overflow-hidden rounded-4xl bg-slate-200 mb-6" />

      {/* Content Skeleton */}
      <div className="px-3 pb-4 space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-6 w-24 bg-slate-200 rounded-full" />
          <div className="h-4 w-20 bg-slate-100 rounded-full" />
        </div>

        <div className="space-y-2">
          <div className="h-8 w-full bg-slate-200 rounded-lg" />
          <div className="h-8 w-3/4 bg-slate-200 rounded-lg" />
        </div>

        <div className="space-y-1">
          <div className="h-4 w-full bg-slate-100 rounded" />
          <div className="h-4 w-5/6 bg-slate-100 rounded" />
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          <div className="h-4 w-16 bg-slate-100 rounded" />
          <div className="h-6 w-6 bg-slate-200 rounded-full" />
        </div>
      </div>
    </div>
  );
}
