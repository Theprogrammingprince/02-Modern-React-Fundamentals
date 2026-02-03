import { useState } from "react";

export function useBookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    guests: 1,
    dates: { checkIn: "", checkOut: "" },
    payment: "",
  });

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return { step, formData, nextStep, prevStep, updateField };
}
