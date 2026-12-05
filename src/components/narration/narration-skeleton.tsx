export default function NarrationSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="h-48 w-full animate-pulse rounded-xl bg-gray-600" />
      ))}
    </div>
  );
}
