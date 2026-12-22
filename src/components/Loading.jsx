export default function Loading() {
  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800"
        >
          <div className="h-48 animate-pulse bg-gray-200 dark:bg-gray-700" />

          <div className="space-y-5 p-6">
            <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />

            <div className="space-y-3">
              <div className="h-3 w-full animate-pulse rounded bg-gray-100 dark:bg-gray-700" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-gray-100 dark:bg-gray-700" />
              <div className="h-3 w-3/4 animate-pulse rounded bg-gray-100 dark:bg-gray-700" />
            </div>

            <div className="h-8 animate-pulse rounded bg-gray-100 dark:bg-gray-700" />
          </div>
        </div>
      ))}
    </div>
  );
}