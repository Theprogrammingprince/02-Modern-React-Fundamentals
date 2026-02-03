"use client";
import { useState } from "react";

export default function ReviewSystem() {
  const [review, setReview] = useState("");

  const submitReview = () => {
    alert(`Review submitted: ${review}`);
    setReview("");
  };

  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">Leave a Review</h3>
      <textarea
        value={review}
        onChange={(e) => setReview(e.target.value)}
        className="border p-2 rounded w-full"
        rows={4}
      />
      <button onClick={submitReview} className="bg-black text-white px-4 py-2 rounded">
        Submit Review
      </button>
    </div>
  );
}
