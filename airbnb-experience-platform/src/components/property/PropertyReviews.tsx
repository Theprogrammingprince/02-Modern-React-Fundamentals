"use client";
import { useState } from "react";

type Review = {
  id: number;
  author: string;
  comment: string;
};

export default function PropertyReviews() {
  const [reviews, setReviews] = useState<Review[]>([
    { id: 1, author: "Alice", comment: "Great place!" },
    { id: 2, author: "John", comment: "Very clean and comfortable." },
  ]);

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Guest Reviews</h3>
      {reviews.map((review) => (
        <div key={review.id} className="border p-3 rounded">
          <p className="font-medium">{review.author}</p>
          <p className="text-gray-700">{review.comment}</p>
        </div>
      ))}
    </div>
  );
}
