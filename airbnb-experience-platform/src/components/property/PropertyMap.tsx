"use client";

type PropertyMapProps = {
  latitude: number;
  longitude: number;
};

export default function PropertyMap({ latitude, longitude }: PropertyMapProps) {
  return (
    <div className="border rounded p-4 text-center">
      <p className="font-semibold">Map Placeholder</p>
      <p className="text-sm text-gray-600">
        Lat: {latitude}, Lng: {longitude}
      </p>
    </div>
  );
}
