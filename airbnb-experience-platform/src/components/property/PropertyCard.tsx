"use client";
import React from "react";
import { useAppContext } from "@/context/AppContext";
import Link from "next/link";

type PropertyCardProps = {
  id: string;
  title: string;
  price: number;
  image: string;
  rating?: number;
  reviews?: number;
  location?: string;
};

const PropertyCard = React.memo(function PropertyCard({
  id,
  title,
  price,
  image,
  rating = 4.8,
  reviews = 120,
  location = "Unknown",
}: PropertyCardProps) {
  const { favorites, toggleFavorite } = useAppContext();
  const isFavorite = favorites.includes(id);

  const handleToggle = React.useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(id);
  }, [id, toggleFavorite]);

  return (
    <Link href={`/property/${id}`}>
      <div className="group cursor-pointer rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105">
        {/* Image Container */}
        <div className="relative w-full h-64 bg-gray-200 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:brightness-90 transition-all duration-300"
            loading="lazy"
          />
          {/* Favorite Button */}
          <button
            onClick={handleToggle}
            className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow z-10"
            aria-label="Add to wishlist"
          >
            <span className="text-xl">{isFavorite ? "❤️" : "🤍"}</span>
          </button>
        </div>

        {/* Content Container */}
        <div className="p-4">
          {/* Title */}
          <h3 className="font-semibold text-gray-900 text-lg line-clamp-2 group-hover:text-rose-500 transition-colors">
            {title}
          </h3>

          {/* Location */}
          <p className="text-sm text-gray-600 mt-1">{location}</p>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-2">
            <span className="text-yellow-500">⭐</span>
            <span className="font-semibold text-gray-900">{rating}</span>
            <span className="text-gray-500 text-sm">({reviews})</span>
          </div>

          {/* Price */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-baseline gap-1">
              <span className="font-bold text-lg text-gray-900">${price}</span>
              <span className="text-gray-600 text-sm">per night</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
});

export default PropertyCard;
