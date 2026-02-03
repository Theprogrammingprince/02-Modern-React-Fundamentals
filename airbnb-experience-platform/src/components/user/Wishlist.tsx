"use client";
import { useAppContext } from "@/context/AppContext";
import Button from "@/components/shared/Button";

// Mock wishlist data with images
const wishlistItems = [
  {
    id: "1",
    title: "Luxurious Beachfront Villa",
    price: 220,
    location: "Malibu, California",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    rating: 4.9,
    reviews: 312,
  },
  {
    id: "2",
    title: "Modern Downtown Loft",
    price: 145,
    location: "New York City, NY",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
    rating: 4.7,
    reviews: 248,
  },
  {
    id: "3",
    title: "Cozy Mountain Cabin",
    price: 185,
    location: "Aspen, Colorado",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
    rating: 4.8,
    reviews: 189,
  },
];

export default function Wishlist() {
  const { favorites, toggleFavorite } = useAppContext();
  const favoriteItems = wishlistItems.filter((item) => favorites.includes(item.id));

  return (
    <div>
      {favoriteItems.length === 0 ? (
        <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
          <p className="text-3xl mb-4">🤍</p>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No favorites yet</h3>
          <p className="text-gray-600 mb-6">Start exploring and add properties to your wishlist!</p>
          <Button variant="primary">
            Explore Properties
          </Button>
        </div>
      ) : (
        <div>
          <p className="text-lg text-gray-600 mb-6">
            You have <span className="font-bold text-rose-500">{favoriteItems.length}</span> saved property{favoriteItems.length !== 1 ? "ies" : ""}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteItems.map((item) => (
              <div
                key={item.id}
                className="group rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative w-full h-64 bg-gray-200 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:brightness-90 transition-all duration-300"
                    loading="lazy"
                  />
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow z-10"
                    aria-label="Remove from wishlist"
                  >
                    <span className="text-xl">❤️</span>
                  </button>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 text-lg line-clamp-2 group-hover:text-rose-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{item.location}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-semibold text-gray-900">{item.rating}</span>
                    <span className="text-gray-500 text-sm">({item.reviews})</span>
                  </div>

                  {/* Price & Action */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-1">
                        <span className="font-bold text-lg text-gray-900">${item.price}</span>
                        <span className="text-gray-600 text-sm">per night</span>
                      </div>
                      <Button variant="secondary" className="text-sm py-1 px-3">
                        Book
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
