"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useSearchParams, useRouter } from "next/navigation";
import { ChangeEvent } from "react";
export default function FilterSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const updateQuery = () => {
    router.replace(`?${params.toString()}`);
  };
  const handleCheckbox = (key: string, checked: boolean) => {
    if (checked) {
      params.set(key, key === "inStock" ? "1" : "0");
    } else {
      params.delete(key);
    }
    updateQuery();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (!value) {
      params.delete(name);
    } else {
      params.set(name, value);
    }
    updateQuery();
  };

  return (
    <div className="w-full max-w-sm py-2 space-y-4">
      <h2 className="text-lg font-medium">Filters</h2>
      <div>
        <h3 className="text-sm font-medium mb-2">Availability</h3>
        <div className="space-y-3">
          {[
            { key: "inStock", label: "In stock (243)" },
            { key: "outOfStock", label: "Out of stock (27)" },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center space-x-2 text-sm">
              <Checkbox
                onCheckedChange={(checked) =>
                  handleCheckbox(key, Boolean(checked))
                }
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>
      <Separator />
      <div>
        <h3 className="text-sm font-medium mb-2">Price</h3>

        <div className="space-y-3">
          {[
            { name: "priceFrom", placeholder: "From" },
            { name: "priceTo", placeholder: "To" },
          ].map(({ name, placeholder }) => (
            <div key={name} className="flex gap-2 items-center">
              <span className="text-sm">₨</span>
              <Input
                type="number"
                name={name}
                placeholder={placeholder}
                onChange={handleChange}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
