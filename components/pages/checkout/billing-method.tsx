"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import BillingAddress from "./billing-address";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

function BillingMethodComponent() {
  const { setValue, unregister } = useFormContext();

  // Watch form-controlled billingType
  const billingType = useWatch({ name: "billing.billingType" });

  // Local UI state (checkbox)
  const [useShipping, setUseShipping] = useState(
    billingType === "billing-as-shipping"
  );

  // When checkbox clicked
  const handleChange = useCallback(
    (checked: boolean) => {
      setUseShipping(checked);

      if (checked) {
        setValue("billing.billingType", "billing-as-shipping");
        unregister("billing.billingAddress");
      } else {
        setValue("billing.billingType", "different-billing");
      }
    },
    [setValue, unregister]
  );

  // In case the form sets billingType externally
  useEffect(() => {
    if (billingType === "billing-as-shipping") {
      unregister("billing.billingAddress");
    }
  }, [billingType, unregister]);

  return (
    <div className="space-y-4">
      {/* Checkbox Row */}
      <div className="flex items-center gap-2">
        <Checkbox checked={useShipping} onCheckedChange={handleChange} />
        <Label>Use shipping address as billing</Label>
      </div>

      {/* When unchecked, show billing address form */}
      {!useShipping && (
        <div className="pl-6">
          <BillingAddress />
        </div>
      )}
    </div>
  );
}

export default React.memo(BillingMethodComponent);
