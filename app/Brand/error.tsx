"use client";

export default function Error({ reset }: any) {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h2 className="text-2xl font-bold mb-4">
        Something went wrong 😢
      </h2>
      <button
        onClick={() => reset()}
        className="px-6 py-3 bg-emerald-500 text-white rounded-lg"
      >
        Try again
      </button>
    </div>
  );
}