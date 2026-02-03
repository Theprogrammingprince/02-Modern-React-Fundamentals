"use client";

type PropertyDetailsProps = {
  title: string;
  description: string;
  amenities: string[];
};

export default function PropertyDetails({ title, description, amenities }: PropertyDetailsProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="text-gray-700">{description}</p>
      <ul className="list-disc pl-5">
        {amenities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
