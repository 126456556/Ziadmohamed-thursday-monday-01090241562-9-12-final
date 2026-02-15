export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-10 animate-pulse">

      {/* Title Skeleton */}
      <div className="h-8 w-1/4 bg-gray-200 rounded mb-8"></div>

      {/* Cart Items Skeleton */}
      <div className="space-y-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex items-center gap-6 border p-4 rounded-lg"
          >
            <div className="w-24 h-24 bg-gray-200 rounded"></div>

            <div className="flex-1 space-y-3">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>

            <div className="h-6 w-16 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>

      {/* Total Section */}
      <div className="mt-10 border-t pt-6">
        <div className="h-6 w-1/3 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
}