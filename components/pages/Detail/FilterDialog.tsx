"use client";

import { useForm } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { X, Minus } from "lucide-react"; // Import icons for the header/sections
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FilterFormValues } from "@/types";
import { FilterIcon } from "@/public/svgs";



export function FilterDialogDemo() {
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
    <Dialog>
      <DialogTrigger asChild>
        <span className="flex items-center gap-1 lg:hidden cursor-pointer">
          <FilterIcon /> Filter 
        </span>
      </DialogTrigger>

      <DialogContent className="p-0 border-none sm:rounded-none sm:max-w-[425px] h-full sm:h-auto">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader className="p-4 flex flex-row items-center justify-between border-b">
            <DialogTitle className="text-lg font-medium">
              Filters
            </DialogTitle>
          
          </DialogHeader>

          {/* Step 3: Scrollable Content Area */}
          <div className="p-4 space-y-6">
            {/* Availability Section */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-medium">Availability</h3>
                {/* Collapse/Expand Icon */}
                <Minus className="h-4 w-4 text-muted-foreground cursor-pointer" />
              </div>

              <div className="space-y-3">
                <label className="flex items-center space-x-3 text-sm">
                  <Checkbox id="inStock" {...register("inStock")} />
                  <span className="leading-none select-none">
                    In stock (243)
                  </span>
                </label>

                <label className="flex items-center space-x-3 text-sm">
                  <Checkbox id="outOfStock" {...register("outOfStock")} />
                  <span className="leading-none select-none">
                    Out of stock (27)
                  </span>
                </label>
              </div>
            </div>

            <Separator />

            {/* Price Section */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-medium">Price</h3>
                {/* Collapse/Expand Icon */}
                <Minus className="h-4 w-4 text-muted-foreground cursor-pointer" />
              </div>

              <div className="flex gap-4">
                {/* Price From Input */}
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                    $!
                  </span>
                  <Input
                    type="number"
                    placeholder="From"
                    {...register("priceFrom")}
                    className="pl-8" // Add padding to make space for the currency symbol
                  />
                </div>

                {/* Price To Input */}
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                    $!
                  </span>
                  <Input
                    type="number"
                    placeholder="To"
                    {...register("priceTo")}
                    className="pl-8" // Add padding to make space for the currency symbol
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Step 4: Footer for actions (optional, but good practice for a form) */}
          <DialogFooter className="p-4 border-t">
            {/* You can add Reset/Apply buttons here, or simply rely on the form submission */}
            <Button type="button" variant="outline" onClick={() => reset()}>
              Reset
            </Button>
            <Button type="submit">Apply Filters</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}