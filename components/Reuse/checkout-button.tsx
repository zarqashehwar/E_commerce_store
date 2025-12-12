"use client";

import { Button } from "@/components/ui/button";
import { useWatch } from "react-hook-form";

export default function AutoSubmitButton() {
  const paymentMethod = useWatch({ name: "payment.method" });

  let label = "Place Order";

  if (paymentMethod === "stripe-payment") {
    label = "Pay Now";
  } else if (paymentMethod === "pay-apple-google-pay") {
    label = "Pay with Wallet";
  }

  return <Button type="submit" >{label}</Button>;
}
