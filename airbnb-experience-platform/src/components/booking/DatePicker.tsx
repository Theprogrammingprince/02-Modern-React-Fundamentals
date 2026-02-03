"use client";
import { useState } from "react";

export default function DatePicker() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  return (
    <div className="space-y-2">
      <label className="block">
        Check-in:
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </label>

      <label className="block">
        Check-out:
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </label>
    </div>
  );
}
