export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-10 animate-pulse">
      <div className="bg-gray-200 h-48 w-48 mx-auto rounded mb-6"></div>
      <div className="h-6 bg-gray-200 w-1/3 mx-auto rounded mb-4"></div>
      <div className="h-4 bg-gray-200 w-1/2 mx-auto rounded"></div>
    </div>
  );
}