"use client";

import { useFormContext, Controller } from "react-hook-form";
import FloatingInput from "@/components/ui/floating-input";
import FloatingSelect from "@/components/ui/floating-select";
import { PhoneInput } from "@/components/ui/phone-input";
import * as countryCodes from "country-codes-list";
import { CheckoutFormData } from "@/lib/schema/checkout-schema";

export default function BillingAddress() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<CheckoutFormData>();

  // COUNTRY LIST
  const countryList = countryCodes.customList("countryCode", "{countryNameEn}");
  const countryOptions = Object.entries(countryList).map(([code, name]) => ({
    label: name as string,
    value: code,
  }));

  return (
    <div className="space-y-4 w-full max-w-2xl mx-auto p-4">

      {/* COUNTRY SELECT */}
      <Controller
        name="billing.billingAddress.country"
        control={control}
        render={({ field }) => (
          <FloatingSelect
            label="Country"
            options={countryOptions}
            error={errors?.billing?.billingAddress?.country?.message}
            {...field}
          />
        )}
      />

      <div className="flex gap-2">
        <FloatingInput
          label="First name"
          {...register("billing.billingAddress.firstName")}
          error={errors.billing?.billingAddress?.firstName?.message}
        />

        <FloatingInput
          label="Last name"
          {...register("billing.billingAddress.lastName")}
          error={errors.billing?.billingAddress?.lastName?.message}
        />
      </div>

      <FloatingInput
        label="Company (optional)"
        {...register("billing.billingAddress.company")}
        error={errors.billing?.billingAddress?.company?.message}
      />

      <FloatingInput
        label="Address"
        {...register("billing.billingAddress.address")}
        error={errors.billing?.billingAddress?.address?.message}
      />

      <FloatingInput
        label="Apartment (optional)"
        {...register("billing.billingAddress.apartment")}
        error={errors.billing?.billingAddress?.apartment?.message}
      />

      <div className="flex gap-2">
        <FloatingInput
          label="City"
          {...register("billing.billingAddress.city")}
          error={errors.billing?.billingAddress?.city?.message}
        />

        <FloatingInput
          label="Emirate"
          {...register("billing.billingAddress.emirate")}
          error={errors.billing?.billingAddress?.emirate?.message}
        />
      </div>

      <div className="flex gap-2">
       <Controller
  name="billing.billingAddress.phone"
  control={control}
  defaultValue=""
  render={({ field, fieldState }) => (
    <PhoneInput
      {...field}
      value={field.value || ""}
      onChange={(v) => field.onChange(v)}
      error={fieldState.error?.message}  // <-- BEST PRACTICE
      label="Phone Number"
    />
  )}
/>
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" id="save" className="w-4 h-4" />
        <label htmlFor="save" className="text-sm">
          Save this information for next time
        </label>
      </div>
    </div>
  );
}
