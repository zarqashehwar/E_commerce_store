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
import toast from "react-hot-toast";
import { ProductVariantFormProps, VariantFormValues } from "@/types";
import QuantityButton from "@/components/Reuse/quantity-button";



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
  const handleQuantity = async(qty:number)=>{
    setQuantity(qty)
  }
  const onSubmit = async (data: VariantFormValues) => {
    const payload = {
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
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart`, {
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
         <QuantityButton quantity={quantity} onChange={handleQuantity} />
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
