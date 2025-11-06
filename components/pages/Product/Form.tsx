"use client";

import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";
import { ProductVariantFormProps, VariantFormValues } from "@/types";



export default function ProductVariantForm({
  userId,
  productId,
  productName,
  price,
}: ProductVariantFormProps) {
  const { control, handleSubmit, reset } = useForm<VariantFormValues>({
    defaultValues: { height: "", pot: "" },
  });

  const [quantity, setQuantity] = useState(1);
  const increaseQty = () => setQuantity((prev) => prev + 1);
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const onSubmit = async (data: VariantFormValues) => {
    const payload = {
      user: userId,
      items: [
        {
          product: productId,
          price,
          quantity,
          variants: {
            height: data.height,
            pot: data.pot,
          },
        },
      ],
    };

    console.log("📦 Cart Payload:", payload);

    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to add product to cart");

      toast.success(`${productName} added to cart successfully!`);
      reset();
      setQuantity(1);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full flex flex-col gap-3 mb-10"
    >
      {/* Select Height */}
      <Controller
        name="height"
        control={control}
        render={({ field }) => (
          <Select onValueChange={field.onChange} value={field.value}>
            <SelectTrigger className="w-full text-sm py-6 rounded-sm">
              <SelectValue placeholder="Select Height" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="20-25cm">20 - 25cm overall height</SelectItem>
              <SelectItem value="30-35cm">30 - 35cm overall height</SelectItem>
              <SelectItem value="40-45cm">40 - 45cm overall height</SelectItem>
            </SelectContent>
          </Select>
        )}
      />

      {/* Select Pot */}
      <Controller
        name="pot"
        control={control}
        render={({ field }) => (
          <Select onValueChange={field.onChange} value={field.value}>
            <SelectTrigger className="w-full text-sm py-6 rounded-sm">
              <SelectValue placeholder="Select Pot" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default Nursery Pot</SelectItem>
              <SelectItem value="ceramic">Ceramic Pot</SelectItem>
              <SelectItem value="plastic">Plastic Pot</SelectItem>
            </SelectContent>
          </Select>
        )}
      />

      {/* Quantity */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Quantity</label>
        <div className="flex items-center gap-4 h-13">
          <div className="flex items-center w-fit text-primary border rounded-sm overflow-hidden h-full">
  <button
    type="button"
    onClick={decreaseQty}
    className="px-3 h-full text-lg font-semibold "
  >
    –
  </button>

  <input
    type="number"
    value={quantity }
     onChange={(e) => {
      const val = Number(e.target.value);
      if (!isNaN(val) && val >= 1) {
        setQuantity(val);
      }
    }}
    className="w-14 text-center outline-none border-x border-gray-200 "
  />
 

  <button
    type="button"
    onClick={increaseQty}
    className="px-3 h-full text-lg font-semibold  "
  >
    +
  </button>


       
        </div>
           <Button type="submit" variant="outline" className="flex-1 h-full rounded-sm">
            Add to Cart
          </Button>
      </div>
      </div>

      {/* Buy it Now Button */}
      <Button
        type="button"
        onClick={() =>
          toast.success(`Proceed to buy ${productName} (${quantity} pcs)`)
        }
        className="w-full rounded-sm h-13">
        Buy it Now
      </Button>
    </form>
  );
}
