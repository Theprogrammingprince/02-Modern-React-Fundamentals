"use client";

type GuestSelectorProps = {
  guests: number;
  onChange: (value: number) => void;
};

export default function GuestSelector({ guests, onChange }: GuestSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="block font-medium">Guests</label>
      <input
        type="number"
        min={1}
        value={guests}
        onChange={(e) => onChange(Number(e.target.value))}
        className="border p-2 rounded w-full"
      />
    </div>
  );
}
