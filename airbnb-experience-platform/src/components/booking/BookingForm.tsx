"use client";
import { useBookingForm } from "@/hooks/useBookingForm";
import GuestSelector from "./GuestSelector";
import DatePicker from "./DatePicker";
import PriceCalculator from "./PriceCalculator";
import PaymentForm from "./PaymentForm";

export default function BookingForm() {
  const { step, formData, nextStep, prevStep, updateGuests, updateDates, updatePayment } = useBookingForm();

  return (
    <div className="border p-6 rounded space-y-4 max-w-md">
      <h2 className="text-2xl font-semibold">Book Your Stay</h2>

      {step === 1 && (
        <>
          <GuestSelector
            guests={formData.guests}
            onChange={updateGuests}
          />
          <DatePicker 
            checkIn={formData.dates.checkIn}
            checkOut={formData.dates.checkOut}
            onChange={updateDates}
          />
          <button onClick={nextStep} className="bg-black text-white px-4 py-2 rounded">
            Continue
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <PriceCalculator nights={3} pricePerNight={120} cleaningFee={40} />
          <div className="flex justify-between">
            <button onClick={prevStep} className="border px-4 py-2 rounded">
              Back
            </button>
            <button onClick={nextStep} className="bg-black text-white px-4 py-2 rounded">
              Continue
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <PaymentForm 
            cardNumber={formData.payment.cardNumber}
            expiry={formData.payment.expiry}
            cvv={formData.payment.cvv}
            onChange={updatePayment}
          />
          <div className="flex justify-between">
            <button onClick={prevStep} className="border px-4 py-2 rounded">
              Back
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded">
              Confirm Booking
            </button>
          </div>
        </>
      )}
    </div>
  );
}
