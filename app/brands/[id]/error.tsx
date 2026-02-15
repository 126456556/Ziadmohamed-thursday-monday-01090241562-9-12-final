"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="text-center py-10">
      <h2 className="text-red-500 text-xl mb-4">
        حصل خطأ في تحميل البراند
      </h2>

      <button
        onClick={() => reset()}
        className="bg-emerald-500 text-white px-4 py-2 rounded"
      >
        حاول تاني
      </button>
    </div>
  );
}