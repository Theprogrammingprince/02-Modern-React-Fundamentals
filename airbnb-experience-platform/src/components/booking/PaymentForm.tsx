"use client";

interface PaymentFormProps {
  cardNumber: string;
  expiry: string;
  cvv: string;
  onChange: (cardNumber: string, expiry: string, cvv: string) => void;
}

export default function PaymentForm({ cardNumber, expiry, cvv, onChange }: PaymentFormProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">Payment Details</h3>
      <input
        placeholder="Card Number"
        value={cardNumber}
        onChange={(e) => onChange(e.target.value, expiry, cvv)}
        className="border p-2 rounded w-full"
      />
      <input
        placeholder="Expiry Date (MM/YY)"
        value={expiry}
        onChange={(e) => onChange(cardNumber, e.target.value, cvv)}
        className="border p-2 rounded w-full"
      />
      <input
        placeholder="CVV"
        value={cvv}
        onChange={(e) => onChange(cardNumber, expiry, e.target.value)}
        className="border p-2 rounded w-full"
      />
    </div>
  );
}
