import LoadingSkeleton from "@/components/LoadingSkeleton";

export default function Loading() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 animate-pulse">
          <div className="mb-4 h-4 w-24 rounded bg-white/10" />
          <div className="h-10 w-64 rounded bg-white/10" />
          <div className="mt-2 h-5 w-96 rounded bg-white/5" />
        </div>
        <LoadingSkeleton />
      </div>
    </div>
  );
}
