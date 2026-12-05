export default function Loading() {
  return (
    <div className="flex w-full flex-col gap-4 p-4" dir="rtl">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-48 w-full animate-pulse rounded-xl bg-gray-600" />
      ))}
    </div>
  );
}
