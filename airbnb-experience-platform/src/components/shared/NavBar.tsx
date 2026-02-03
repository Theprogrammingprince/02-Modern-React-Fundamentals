"use client";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";

export default function Navbar() {
  const { favorites } = useAppContext();

  return (
    <nav className="w-full border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-rose-500">airbnb</span>
          <span className="text-xs text-gray-600 font-semibold">xp</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <Link href="/" className="text-gray-700 hover:text-rose-500 transition-colors font-medium">
            Explore
          </Link>

          <Link href="/wishlist" className="relative text-gray-700 hover:text-rose-500 transition-colors font-medium flex items-center gap-2">
            ❤️ Wishlist
            {favorites.length > 0 && (
              <span className="ml-1 text-xs bg-rose-500 text-white px-2 py-0.5 rounded-full font-bold">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link href="/profile" className="text-gray-700 hover:text-rose-500 transition-colors font-medium">
            👤 Profile
          </Link>

          <Link
            href="/booking"
            className="bg-rose-500 text-white px-4 py-2 rounded-lg hover:bg-rose-600 transition-colors font-semibold"
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
