"use client";

export default function PaymentForm() {
  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">Payment Details</h3>
      <input placeholder="Card Number" className="border p-2 rounded w-full" />
      <input placeholder="Expiry Date" className="border p-2 rounded w-full" />
      <input placeholder="CVV" className="border p-2 rounded w-full" />
    </div>
  );
}
