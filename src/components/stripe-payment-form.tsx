"use client";

import { useState, FormEvent } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { CreditCard } from "lucide-react";

interface StripePaymentFormProps {
  clientSecret: string;
  amount: number;
  items: Array<{ productId: string; quantity: number }>;
  onSuccess: (orderId: string) => void;
  onError: (error: string) => void;
}

export default function StripePaymentForm({
  clientSecret,
  amount,
  items,
  onSuccess,
  onError,
}: StripePaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!stripe || !elements) {
      onError("Stripe not loaded. Please refresh the page.");
      return;
    }

    setIsProcessing(true);

    try {
      // Confirm the payment with Stripe
      const { error: submitError } = await elements.submit();
      if (submitError) {
        onError(submitError.message || "Failed to submit payment form.");
        setIsProcessing(false);
        return;
      }

      // Confirm the payment intent
      const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/checkout?success=true`,
        },
        redirect: "if_required",
      });

      if (confirmError) {
        onError(confirmError.message || "Payment failed.");
        setIsProcessing(false);
        return;
      }

      if (paymentIntent && paymentIntent.status === "succeeded") {
        // Confirm payment with our backend and create order
        const res = await fetch("/api/payments/stripe/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            paymentIntentId: paymentIntent.id,
            items,
          }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => null);
          onError(data?.error || "Failed to create order.");
          setIsProcessing(false);
          return;
        }

        const data = await res.json();
        onSuccess(data.order.id);
      } else {
        onError(`Payment status: ${paymentIntent?.status || "unknown"}`);
        setIsProcessing(false);
      }
    } catch (err) {
      onError(err instanceof Error ? err.message : "An unexpected error occurred.");
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className="mt-4 w-full rounded-full bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isProcessing ? (
          <>
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Processing...
          </>
        ) : (
          <>
            <CreditCard className="h-4 w-4" />
            Pay {amount > 0 ? `$${(amount / 100).toFixed(2)}` : ""}
          </>
        )}
      </button>
    </form>
  );
}

