"use client";

import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import FloatingInput from "@/components/ui/floating-input";
import FloatingSelect from "@/components/ui/floating-select";
import {PhoneInput} from "@/components/ui/phone-input";
import * as countryCodes from "country-codes-list";
import { CheckoutFormData } from "@/lib/schema/checkout-schema";

export default function DeliveryForm() {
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
        name="shippingAddress.country"
        control={control}
        render={({ field }) => (
          <FloatingSelect
            label="Country"
            options={countryOptions}
            error={errors?.shippingAddress?.country?.message}
            {...field} // value, onChange, ref
          />
        )}
      />

      <div className="flex gap-2">
        <FloatingInput
          label="First name"
          {...register("shippingAddress.firstName")}
          error={errors.shippingAddress?.firstName?.message}
        />
        <FloatingInput
          label="Last name"
          {...register("shippingAddress.lastName")}
          error={errors.shippingAddress?.lastName?.message}
        />
      </div>

      <FloatingInput
        label="Company (optional)"
        {...register("shippingAddress.company")}
        error={errors.shippingAddress?.company?.message}
      />

      <FloatingInput
        label="Address"
        {...register("shippingAddress.address")}
        error={errors.shippingAddress?.address?.message}
      />

      <FloatingInput
        label="Apartment (optional)"
        {...register("shippingAddress.apartment")}
        error={errors.shippingAddress?.apartment?.message}
      />

      <div className="flex gap-2">
        <FloatingInput
          label="City"
          {...register("shippingAddress.city")}
          error={errors.shippingAddress?.city?.message}
        />
        <FloatingInput
          label="Emirate"
          {...register("shippingAddress.emirate")}
          error={errors.shippingAddress?.emirate?.message}
        />
      </div>

      <div className="flex gap-2">
        {/* PHONE CODE SELECT */}
      <Controller
  name="shippingAddress.phone"
  control={control}
  defaultValue=""
  render={({ field, fieldState }) => (
    <PhoneInput
      {...field}                   // IMPORTANT: binds value + onChange + ref
      value={field.value || ""}    // IMPORTANT: avoid undefined
      onChange={(v) => field.onChange(v)}  // pass final value to RHF
      error={fieldState.error?.message}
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

