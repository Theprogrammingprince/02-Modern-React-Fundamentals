import { useReducer, useState } from "react";

type BookingFormState = {
  guests: number;
  dates: { checkIn: string; checkOut: string };
  payment: { cardNumber: string; expiry: string; cvv: string };
};

type BookingFormAction =
  | { type: "SET_GUESTS"; payload: number }
  | { type: "SET_DATES"; payload: { checkIn: string; checkOut: string } }
  | { type: "SET_PAYMENT"; payload: { cardNumber: string; expiry: string; cvv: string } }
  | { type: "RESET" };

const initialState: BookingFormState = {
  guests: 1,
  dates: { checkIn: "", checkOut: "" },
  payment: { cardNumber: "", expiry: "", cvv: "" },
};

function bookingReducer(state: BookingFormState, action: BookingFormAction): BookingFormState {
  switch (action.type) {
    case "SET_GUESTS":
      return { ...state, guests: action.payload };
    case "SET_DATES":
      return { ...state, dates: action.payload };
    case "SET_PAYMENT":
      return { ...state, payment: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export function useBookingForm() {
  const [stepNum, setStepNum] = useState(1);
  const [formData, dispatch] = useReducer(bookingReducer, initialState);

  const nextStep = () => setStepNum((s) => Math.min(s + 1, 3));
  const prevStep = () => setStepNum((s) => Math.max(s - 1, 1));

  const updateGuests = (guests: number) => {
    dispatch({ type: "SET_GUESTS", payload: guests });
  };

  const updateDates = (checkIn: string, checkOut: string) => {
    dispatch({ type: "SET_DATES", payload: { checkIn, checkOut } });
  };

  const updatePayment = (cardNumber: string, expiry: string, cvv: string) => {
    dispatch({ type: "SET_PAYMENT", payload: { cardNumber, expiry, cvv } });
  };

  const resetForm = () => {
    dispatch({ type: "RESET" });
    setStepNum(1);
  };

  return { step: stepNum, formData, nextStep, prevStep, updateGuests, updateDates, updatePayment, resetForm };
}
