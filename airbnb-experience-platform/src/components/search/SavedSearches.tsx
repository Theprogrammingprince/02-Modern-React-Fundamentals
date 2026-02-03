"use client";
import { useState } from "react";
import Button from "@/components/shared/Button";

export default function SavedSearches() {
  const [searches] = useState([
    { id: 1, name: "Beach Getaways", icon: "🏖️" },
    { id: 2, name: "City Adventures", icon: "🏙️" },
    { id: 3, name: "Mountain Retreats", icon: "⛰️" },
    { id: 4, name: "Luxury Stays", icon: "✨" },
  ]);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Saved Searches</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {searches.map((search) => (
          <button
            key={search.id}
            className="p-6 border-2 border-gray-200 rounded-xl hover:border-rose-500 hover:bg-rose-50 transition-all text-center group"
          >
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
              {search.icon}
            </div>
            <p className="font-semibold text-gray-900 group-hover:text-rose-500 transition-colors">
              {search.name}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <p className="text-gray-600 mb-4">Get alerts for new listings matching your searches</p>
        <Button variant="secondary">Enable Notifications</Button>
      </div>
    </div>
  );
}
