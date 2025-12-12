"use client";

import React, { useMemo, useCallback, useEffect, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CardForm from "./credit-card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import BillingAddress from "../billing-address";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const UseShippingCheckbox = () => {
  const { setValue, watch, unregister } = useFormContext();
  const billingType = watch("billing.billingType");
  const [useShipping, setUseShipping] = useState(
    billingType === "billing-as-shipping"
  );

  const onChange = (checked: boolean) => {
    // Optimistic UI update
    setUseShipping(checked);

    // Update form value
    setValue(
      "billing.billingType",
      checked ? "billing-as-shipping" : "different-billing"
    );

    // Unregister if using shipping address
    if (checked) unregister("billing.billingAddress");
  };

  useEffect(() => {
    if (billingType === "billing-as-shipping") {
      unregister("billing.billingAddress");
    }
  }, [billingType, unregister]);

  return (
    <>
      <Field orientation="horizontal" className="gap-2">
        <Checkbox checked={useShipping} onCheckedChange={onChange} />
        <FieldLabel>Use shipping address as billing</FieldLabel>
      </Field>

      {billingType === "different-billing" && <BillingAddress />}
    </>
  );
};

/* -------------------------------------------------
   MAIN COMPONENT (MEMOIZED)
-------------------------------------------------- */
function PaymentMethodComponent({
  session,
  cardFormRef,
}: {
  session: any;
  cardFormRef: any;
}) {
  const { setValue } = useFormContext();
  const selected = useWatch({ name: "payment.method" });
  const [optimisticMethod, setOptimisticMethod] = useState(selected);

  const options = [
    { id: "stripe-payment", label: "Credit / Debit Card" },
    { id: "cod", label: "Cash on Delivery (COD)" },
    { id: "pay-apple-google-pay", label: "Pay via Apple Pay / Google Pay" },
    { id: "card-on-delivery", label: "Card on Delivery" },
  ];

  const onSelectPayment = useCallback(
    (v: string) => {
      // Optimistic UI update
      setOptimisticMethod(v);

      // Update form value
      setValue("payment.method", v);
    },
    [setValue]
  );

  const elementsOptions = useMemo(
    () => ({
      clientSecret: session.clientSecret,
    }),
    [session.clientSecret]
  );

  return (
    <div className="space-y-4">
      <RadioGroup value={optimisticMethod} onValueChange={onSelectPayment}>
        {options.map((o) => (
          <div key={o.id} className="space-y-2">
            <div
              className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer 
              ${
                optimisticMethod === o.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300"
              }`}
            >
              <RadioGroupItem value={o.id} id={o.id} />
              <Label htmlFor={o.id}>{o.label}</Label>
            </div>

            {/* --- STRIPE FORM RENDERS ONLY WHEN NEEDED --- */}
            {optimisticMethod === "stripe-payment" && o.id === "stripe-payment" && (
              <div className="pl-6 space-y-4">
                <Elements stripe={stripePromise} options={elementsOptions}>
                  <CardForm ref={cardFormRef} />
                </Elements>

                <UseShippingCheckbox />
              </div>
            )}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}

export default React.memo(PaymentMethodComponent);
