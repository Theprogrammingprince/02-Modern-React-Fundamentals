"use client";

interface DatePickerProps {
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
}

export default function DatePicker({ checkIn, checkOut, onChange }: DatePickerProps) {
  return (
    <div className="space-y-2">
      <label className="block">
        Check-in:
        <input
          type="date"
          value={checkIn}
          onChange={(e) => onChange(e.target.value, checkOut)}
          className="border p-2 rounded w-full"
        />
      </label>

      <label className="block">
        Check-out:
        <input
          type="date"
          value={checkOut}
          onChange={(e) => onChange(checkIn, e.target.value)}
          className="border p-2 rounded w-full"
        />
      </label>
    </div>
  );
}
