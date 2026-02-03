"use client";

export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 border-4 border-gray-200 border-t-rose-500 rounded-full animate-spin" />
        <p className="text-gray-600 font-medium">Loading...</p>
      </div>
    </div>
  );
}
