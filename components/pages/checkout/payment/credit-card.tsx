"use client";

import { useState, forwardRef, useImperativeHandle } from "react";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";

const CardForm = forwardRef((props, ref) => {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  const formSubmit = async () => {
    setError("");
    if (!stripe || !elements) return;
    setLoading(true);
    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.href,
      }
    });

    if (stripeError) {
      setError(stripeError.message? stripeError.message : "An unexpected error occurred.");
      setLoading(false);
    }
  };
  useImperativeHandle(ref, () => ({
    formSubmit,
  }));

  return (
    <div className="space-y-4 p-4 border rounded-lg">
      <PaymentElement options={{ layout: "tabs" }} />
      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
});

export default CardForm;
