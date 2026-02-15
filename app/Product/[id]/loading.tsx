export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 animate-pulse">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-8">

        <div className="w-full h-96 bg-gray-300 rounded-xl" />

        <div className="flex flex-col justify-between">
          <div>
            <div className="h-10 w-3/4 bg-gray-300 rounded mb-4" />
            <div className="h-4 w-full bg-gray-300 rounded mb-2" />
            <div className="h-4 w-5/6 bg-gray-300 rounded mb-2" />
            <div className="h-4 w-2/3 bg-gray-300 rounded mb-6" />

            <div className="space-y-3">
              <div className="h-5 w-1/3 bg-gray-300 rounded" />
              <div className="h-5 w-1/4 bg-gray-300 rounded" />
            </div>
          </div>

          <div className="mt-6">
            <div className="h-10 w-1/2 bg-gray-300 rounded mb-4" />
            <div className="h-12 w-full bg-gray-300 rounded-xl" />
          </div>
        </div>

      </div>
    </div>
  );
}