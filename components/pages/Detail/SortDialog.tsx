"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SortFormValues } from "@/types";
import { useState } from "react";
import { sortOptions } from "@/lib/data";
import { SortIcon } from "@/public/svgs";



export function SortDialogDemo() {
  const { watch, setValue, handleSubmit } = useForm<SortFormValues>({
    defaultValues: {
      sortOption: "featured",
    },
  });

  const selectedSort = watch("sortOption");
  const [isOpen, setIsOpen] = useState(false);

  const onSubmit = (data: SortFormValues) => {
    console.log("Sort applied:", data.sortOption);
    // Execute the actual sorting logic here
  };

  const handleSortChange = (value: string) => {
    setValue("sortOption", value, { shouldValidate: true });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <span className="flex items-center gap-1 lg:hidden cursor-pointer ">
                <SortIcon /> Sort 
              </span>
      </DialogTrigger>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent className="p-0 border-none sm:rounded-none sm:max-w-md">
          <DialogHeader className="p-4 flex flex-row items-center justify-between border-b">
            <DialogTitle className="text-lg font-medium">
              Sort by
            </DialogTitle>
          </DialogHeader>

          {/* List of Sort Buttons */}
          <div className="p-4 space-y-2">
            {sortOptions.map((option) => (
              <Button
                key={option.value}
                // Determine style based on the RHF watched value
                variant={selectedSort === option.value ? "default" : "outline"}
                className={`w-full h-12 text-base justify-start ${
                  selectedSort === option.value
                    ? "bg-stone-700 text-white hover:bg-stone-800"
                    : "bg-white hover:bg-gray-50 border-gray-300 text-black"
                }`}
                onClick={() => handleSortChange(option.value)}
                type="button" // Important: Prevent this button from submitting the form
              >
                {option.label}
              </Button>
            ))}
          </div>
          {/* Optional: Add a hidden submit button if you want to explicitly submit the form */}
          {/* <button type="submit" hidden aria-hidden="true"></button> */}
        </DialogContent>
      </form>
    </Dialog>
  );
}