import { useState, useCallback } from "react";

export interface PaymentData {
  cardNumber: string;
  expiry: string;
  cvv: string;
  name: string;
}

interface UsePaymentFlowState {
  step: number;
  paymentData: Partial<PaymentData>;
  isProcessing: boolean;
  error: Error | null;
  success: boolean;
}

export function usePaymentFlow() {
  const [state, setState] = useState<UsePaymentFlowState>({
    step: 1,
    paymentData: {},
    isProcessing: false,
    error: null,
    success: false,
  });

  const updatePaymentData = useCallback((data: Partial<PaymentData>) => {
    setState((prev) => ({
      ...prev,
      paymentData: { ...prev.paymentData, ...data },
      error: null,
    }));
  }, []);

  const nextStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      step: Math.min(prev.step + 1, 3),
    }));
  }, []);

  const prevStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      step: Math.max(prev.step - 1, 1),
    }));
  }, []);

  const processPayment = useCallback(async (amount: number) => {
    setState((prev) => ({
      ...prev,
      isProcessing: true,
      error: null,
    }));

    try {
      // Validate payment data
      if (!state.paymentData.cardNumber || !state.paymentData.expiry || !state.paymentData.cvv) {
        throw new Error("Incomplete payment information");
      }

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Validate card (simple Luhn algorithm check would go here)
      const cardNumber = state.paymentData.cardNumber.replace(/\s/g, "");
      if (!/^\d{13,19}$/.test(cardNumber)) {
        throw new Error("Invalid card number");
      }

      setState((prev) => ({
        ...prev,
        isProcessing: false,
        success: true,
        step: 3,
      }));

      return {
        success: true,
        transactionId: `TXN-${Date.now()}`,
        amount,
      };
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isProcessing: false,
        error: error instanceof Error ? error : new Error("Payment failed"),
      }));
      throw error;
    }
  }, [state.paymentData]);

  const reset = useCallback(() => {
    setState({
      step: 1,
      paymentData: {},
      isProcessing: false,
      error: null,
      success: false,
    });
  }, []);

  return {
    ...state,
    updatePaymentData,
    nextStep,
    prevStep,
    processPayment,
    reset,
  };
}
