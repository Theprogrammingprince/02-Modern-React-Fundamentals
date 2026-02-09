"use client";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import { Suspense } from "react";

function NavbarContent() {
  const { favorites, theme, toggleTheme } = useAppContext();

  return (
    <nav className="w-full border-b border-gray-200 bg-white dark:bg-gray-900 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-rose-500">airbnb</span>
          <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">xp</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-rose-500 transition-colors font-medium">
            Explore
          </Link>

          <Link href="/wishlist" className="relative text-gray-700 dark:text-gray-300 hover:text-rose-500 transition-colors font-medium flex items-center gap-2">
            ❤️ Wishlist
            {favorites.length > 0 && (
              <span className="ml-1 text-xs bg-rose-500 text-white px-2 py-0.5 rounded-full font-bold">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link href="/profile" className="text-gray-700 dark:text-gray-300 hover:text-rose-500 transition-colors font-medium">
            👤 Profile
          </Link>

          <button
            onClick={toggleTheme}
            className="relative p-2 rounded-lg transition-all duration-200 
                       bg-gray-100 hover:bg-gray-200 active:bg-gray-300
                       dark:bg-gray-800 dark:hover:bg-gray-700 dark:active:bg-gray-600
                       text-gray-700 dark:text-gray-300 hover:text-rose-500
                       text-xl font-medium"
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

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

function NavbarFallback() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white dark:bg-gray-900 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-rose-500">airbnb</span>
          <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">xp</span>
        </Link>
        <div className="flex items-center gap-8">
          <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      </div>
    </nav>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<NavbarFallback />}>
      <NavbarContent />
    </Suspense>
  );
}
