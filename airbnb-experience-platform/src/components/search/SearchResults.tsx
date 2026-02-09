"use client";
import { useMemo } from "react";
import PropertyCard from "@/components/property/PropertyCard";
import { useSearchContext } from "@/context/SearchContext";

const mockResults = [
  {
    id: "1",
    title: "Luxurious Beachfront Villa",
    price: 220,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    rating: 4.9,
    reviews: 312,
    location: "Malibu, California",
  },
  {
    id: "2",
    title: "Modern Downtown Loft",
    price: 145,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
    rating: 4.7,
    reviews: 248,
    location: "New York City, NY",
  },
  {
    id: "3",
    title: "Cozy Mountain Cabin",
    price: 185,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
    rating: 4.8,
    reviews: 189,
    location: "Aspen, Colorado",
  },
  {
    id: "4",
    title: "Charming Parisian Apartment",
    price: 175,
    image: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=800&h=600&fit=crop",
    rating: 4.9,
    reviews: 425,
    location: "Paris, France",
  },
  {
    id: "5",
    title: "Tropical Island Bungalow",
    price: 210,
    image: "https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=800&h=600&fit=crop",
    rating: 4.8,
    reviews: 354,
    location: "Bora Bora, French Polynesia",
  },
  {
    id: "6",
    title: "Japanese Traditional House",
    price: 165,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop",
    rating: 4.7,
    reviews: 276,
    location: "Kyoto, Japan",
  },
  {
    id: "7",
    title: "Rustic Tuscan Villa",
    price: 195,
    image: "https://images.unsplash.com/photo-1544953519-9d5e1c0a8f07?w=800&h=600&fit=crop",
    rating: 4.9,
    reviews: 398,
    location: "Tuscany, Italy",
  },
  {
    id: "8",
    title: "Dubai Luxury Penthouse",
    price: 320,
    image: "https://images.unsplash.com/photo-1512453804353-32941c465d91?w=800&h=600&fit=crop",
    rating: 4.8,
    reviews: 156,
    location: "Dubai, UAE",
  },
];

export default function SearchResults() {
  const { filters } = useSearchContext();

  const filteredResults = useMemo(() => {
    return mockResults.filter((property) => {
      // Filter by location (case-insensitive substring match)
      if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Filter by price range
      if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
        return false;
      }

      // Filter by rating
      if (filters.rating > 0 && property.rating < filters.rating) {
        return false;
      }

      return true;
    });
  }, [filters.location, filters.priceRange, filters.rating]);

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Stays available in your area
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          {filteredResults.length} properties found
        </p>
      </div>

      {filteredResults.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredResults.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          {/* Load More Button */}
          <div className="mt-12 text-center">
            <button className="px-8 py-3 border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              Show more results
            </button>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-gray-500 dark:text-gray-400">No properties match your filters.</p>
          <p className="text-gray-400 dark:text-gray-500 mt-2">Try adjusting your search criteria.</p>
        </div>
      )}
    </div>
  );
}
