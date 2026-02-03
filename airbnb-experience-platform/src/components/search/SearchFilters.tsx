"use client";
import { useState } from "react";
import Button from "@/components/shared/Button";

export default function SearchFilters() {
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState(1);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [propertyType, setPropertyType] = useState<string[]>([]);
  const [rating, setRating] = useState(0);

  const propertyTypes = ["Entire home", "Private room", "Shared room"];
  const amenities = ["WiFi", "Kitchen", "Parking", "Pool", "AC", "Heating"];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-md">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Search & Filter</h2>

      {/* Location & Guests Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 pb-8 border-b border-gray-200">
        {/* Location */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            📍 Location
          </label>
          <input
            placeholder="Where are you going?"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
          />
        </div>

        {/* Guests */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            👥 Guests
          </label>
          <input
            type="number"
            min={1}
            max={16}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-8 pb-8 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">💰 Price Per Night</h3>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-sm text-gray-600">Min</label>
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm"
              />
            </div>
            <div className="flex-1">
              <label className="text-sm text-gray-600">Max</label>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm"
              />
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="flex-1 accent-rose-500 h-2"
            />
          </div>
          <p className="text-sm font-medium text-gray-700">
            ${priceRange[0]} - ${priceRange[1]} per night
          </p>
        </div>
      </div>

      {/* Property Type */}
      <div className="mb-8 pb-8 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">🏠 Property Type</h3>
        <div className="space-y-3">
          {propertyTypes.map((pt) => (
            <label key={pt} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={propertyType.includes(pt)}
                onChange={(e) =>
                  setPropertyType(
                    e.target.checked
                      ? [...propertyType, pt]
                      : propertyType.filter((t) => t !== pt)
                  )
                }
                className="w-4 h-4 accent-rose-500 rounded cursor-pointer"
              />
              <span className="text-gray-700 font-medium">{pt}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="mb-8 pb-8 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">✨ Amenities</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {amenities.map((amenity) => (
            <button
              key={amenity}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:border-rose-500 hover:bg-rose-50 hover:text-rose-500 transition-all text-sm font-medium text-gray-700"
            >
              {amenity}
            </button>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">⭐ Minimum Rating</h3>
        <div className="flex flex-wrap gap-2">
          {[4.5, 4.0, 3.5, 3.0].map((r) => (
            <button
              key={r}
              onClick={() => setRating(r)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                rating === r
                  ? "bg-rose-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              ★ {r}+
            </button>
          ))}
        </div>
      </div>

      {/* Search Button */}
      <Button variant="primary" className="w-full py-3 text-lg">
        🔍 Search Experiences
      </Button>
    </div>
  );
}
