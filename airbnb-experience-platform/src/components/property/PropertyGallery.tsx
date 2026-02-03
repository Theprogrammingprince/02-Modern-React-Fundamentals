"use client";
import { useState } from "react";

type PropertyGalleryProps = {
  images: string[];
};

export default function PropertyGallery({ images }: PropertyGalleryProps) {
  const [index, setIndex] = useState(0);

  return (
    <div className="relative">
      <img src={images[index]} className="w-full h-64 object-cover rounded" />
      <div className="absolute inset-0 flex justify-between items-center px-4">
        <button onClick={() => setIndex((prev) => (prev - 1 + images.length) % images.length)}>
          ⬅️
        </button>
        <button onClick={() => setIndex((prev) => (prev + 1) % images.length)}>
          ➡️
        </button>
      </div>
    </div>
  );
}
