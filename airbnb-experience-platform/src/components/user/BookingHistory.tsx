"use client";
import { useState } from "react";
import Button from "@/components/shared/Button";

type Booking = {
  id: number;
  property: string;
  location: string;
  date: string;
  checkOut: string;
  price: number;
  image: string;
  rating: number;
  status: "completed" | "upcoming" | "cancelled";
};

export default function BookingHistory() {
  const [bookings] = useState<Booking[]>([
    {
      id: 1,
      property: "Luxurious Beachfront Villa",
      location: "Malibu, California",
      date: "2025-02-15",
      checkOut: "2025-02-20",
      price: 220,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
      rating: 4.9,
      status: "upcoming",
    },
    {
      id: 2,
      property: "Charming Parisian Apartment",
      location: "Paris, France",
      date: "2024-12-10",
      checkOut: "2024-12-18",
      price: 175,
      image: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=800&h=600&fit=crop",
      rating: 4.8,
      status: "completed",
    },
    {
      id: 3,
      property: "Modern Downtown Loft",
      location: "New York City, NY",
      date: "2024-10-05",
      checkOut: "2024-10-12",
      price: 145,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      rating: 4.7,
      status: "completed",
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "upcoming":
        return "📅 Upcoming";
      case "completed":
        return "✓ Completed";
      case "cancelled":
        return "✕ Cancelled";
      default:
        return status;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Booking History</h2>

      {bookings.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-3xl mb-4">📭</p>
          <p className="text-gray-600">No bookings yet. Start exploring and book your next adventure!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4">
                {/* Image */}
                <div className="sm:col-span-1">
                  <img
                    src={booking.image}
                    alt={booking.property}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>

                {/* Details */}
                <div className="sm:col-span-2">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg text-gray-900">{booking.property}</h3>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${getStatusColor(booking.status)}`}
                    >
                      {getStatusLabel(booking.status)}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mb-3">📍 {booking.location}</p>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-gray-500">Check-in</p>
                      <p className="font-semibold text-gray-900">
                        {new Date(booking.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Check-out</p>
                      <p className="font-semibold text-gray-900">
                        {new Date(booking.checkOut).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Rating */}
                  {booking.status === "completed" && (
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="font-semibold text-gray-900">{booking.rating}</span>
                    </div>
                  )}
                </div>

                {/* Price & Action */}
                <div className="sm:col-span-1 flex flex-col items-end justify-between">
                  <div className="text-right mb-4">
                    <p className="text-xs text-gray-500">Total Price</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ${booking.price * 5}
                    </p>
                    <p className="text-xs text-gray-600">
                      (${booking.price}/night × 5)
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 w-full">
                    {booking.status === "upcoming" && (
                      <>
                        <Button variant="secondary" className="text-xs py-1">
                          Modify
                        </Button>
                        <Button variant="outline" className="text-xs py-1">
                          Cancel
                        </Button>
                      </>
                    )}
                    {booking.status === "completed" && (
                      <Button variant="secondary" className="text-xs py-1">
                        Review
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
