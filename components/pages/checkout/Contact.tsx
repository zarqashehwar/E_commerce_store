"use client";

import { useFormContext } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import FloatingInput from "@/components/ui/floating-input";
import { CheckoutFormData } from "@/lib/schema/checkout-schema";

export default function EmailForm() {
  const { register, watch, setValue, formState } = useFormContext<CheckoutFormData>();
  console.log(formState.errors);

  return (
    <div className="space-y-2 max-w-2xl w-full">
      {/* Email Input */}
      <FloatingInput
        label="Email or mobile phone number"
        placeholder=" "
        {...register("contact.email")}
        error={formState.errors?.contact?.email?.message}  // ✔ FIXED
      />

      {/* Checkbox */}
      <Field orientation="horizontal" className="items-start gap-2 text-sm">
        <Checkbox
          id="offers"
          className="size-4 rounded-none"
          checked={watch("contact.offers")}
          onCheckedChange={(v) => {
            const checked = Boolean(v);
            setValue("contact.offers", checked);
          }}
        />
        <FieldLabel htmlFor="offers" className="font-normal">
          Email me with news and offers
        </FieldLabel>
      </Field>
    </div>
  );
}
