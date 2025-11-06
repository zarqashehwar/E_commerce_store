"use client";

import { useForm } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { FilterFormValues } from "@/types";



export default function FilterSidebar() {
  const { register, handleSubmit, watch, reset } = useForm<FilterFormValues>({
    defaultValues: {
      inStock: false,
      outOfStock: false,
      priceFrom: "",
      priceTo: "",
    },
  });

  const onSubmit = (data: FilterFormValues) => {
    console.log("Filter applied:", data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-sm py-2 space-y-4"
    >
      {/* Filters Heading */}
      <h2 className="text-lg font-medium">Filters</h2>

      {/* Availability */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-medium mb-2">Availability</h3>
          <span className="text-muted-foreground text-sm cursor-pointer">–</span>
        </div>

        <div className="space-y-3">
          <label className="flex items-center space-x-2 text-sm">
            <Checkbox {...register("inStock")} />
            <span>In stock (243)</span>
          </label>

          <label className="flex items-center space-x-2 text-sm">
            <Checkbox {...register("outOfStock")} />
            <span>Out of stock (27)</span>
          </label>
        </div>
      </div>

      <Separator />

      {/* Price */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-medium mb-2">Price</h3>
          <span className="text-muted-foreground text-sm cursor-pointer">–</span>
        </div>

        <div className="space-y-3">
          <div className="flex gap-2 items-center">
          <span className=" text-sm">
              ₨
            </span>
          <div className="w-full">
            
            <Input
              type="number"
              placeholder="From"
              {...register("priceFrom")}
              className=""
            />
          </div>
          </div>
 <div className="flex gap-2 items-center">
          <span className=" text-sm">
              ₨
            </span>
          <div className="w-full">
            <Input
              type="number"
              placeholder="To"
              {...register("priceTo")}
              className=""
            />
            </div>
          </div>
        </div>
      </div>

      {/* <Separator /> */}

      {/* <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={() => reset()}>
          Reset
        </Button>
        <Button type="submit" size="lg" >Apply</Button>
      </div> */}
    </form>
  );
}


