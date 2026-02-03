"use client";
import { useMemo } from "react";

type PriceCalculatorProps = {
  nights: number;
  pricePerNight: number;
  cleaningFee: number;
};

export default function PriceCalculator({ nights, pricePerNight, cleaningFee }: PriceCalculatorProps) {
  const totalPrice = useMemo(() => {
    return nights * pricePerNight + cleaningFee;
  }, [nights, pricePerNight, cleaningFee]);

  return (
    <div className="border p-4 rounded space-y-2">
      <p>Nights: {nights}</p>
      <p>Price per night: ${pricePerNight}</p>
      <p>Cleaning fee: ${cleaningFee}</p>
      <hr />
      <p className="font-bold">Total: ${totalPrice}</p>
    </div>
  );
}
