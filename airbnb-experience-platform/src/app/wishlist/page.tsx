import Wishlist from "@/components/user/Wishlist";

export default function WishlistPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-50 to-orange-50 border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            ❤️ Your Wishlist
          </h1>
          <p className="text-lg text-gray-600 mt-2">Save your favorite places to visit</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <Wishlist />
      </div>
    </main>
  );
}
