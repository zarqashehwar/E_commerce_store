"use client";

import QuantityButton from "@/components/Reuse/quantity-button";
import { Card, CardContent } from "@/components/ui/card";
import { CloseIcon } from "@/public/svgs";
import { CartCardProps, CartItem } from "@/types";
import Image from "next/image";
import { useState } from "react";


export default function CartCard({ item, mutate }:CartCardProps) {
  const { sub_total, variants } = item;
  const { title, price, imageCover } = item.product;

  const [quantity, setQuantity] = useState(item.quantity);

  // ⬇ Update quantity API
  const updateQuantity = async (qty:number) => {
    setQuantity(qty);
     const previousData = mutate(); 
    mutate((current:any) => ({
      
      ...current,
      data: {
        ...current.data,
        items: current.data.items.map((i:any) =>
          i._id === item._id
            ? {
                ...i,
                quantity: qty,
                sub_total: qty * i.price_per_item,
              }
            : i
        ),
        cart: {
          ...current.data.cart,
          total_price: current.data.items.reduce((sum:number, i:any) =>
            i._id === item._id
              ? sum + qty * i.price_per_item
              : sum + i.sub_total, 0
          ),
        },
      },
    }), false);

   const res =  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: qty }),
    });
if (!res.ok) mutate(previousData, false);
    mutate();
  };

  const deleteItem = async () => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/${item._id}`, {
      method: "DELETE",
    });
    mutate(); 
  };

  return (
    <Card className="max-w-4xl mb-4">
      <CardContent className="flex gap-4">

        <Image src={imageCover} alt={title} width={100} height={100}  className="max-sm:size-20 "/>

        <div className="flex-1 flex flex-col items-start sm:flex-row justify-between sm:items-center">
          <div>
            <h3 className="text-base">{title}</h3>

            {variants.height && (
              <p className="text-xs font-extralight">
                <strong>Select Height:</strong> {variants.height}
              </p>
            )}

            {variants.pot && (
              <p className="text-xs font-extralight">
                <strong>Select Pot:</strong> {variants.pot}
              </p>
            )}

            <p className="text-xs font-extralight">
              <strong>Price: </strong> Dhs. {price}
            </p>
          </div>

          <div>
            <p className="text-sm mb-1 font-medium">Quantity</p>

            <div className="flex gap-4 items-center">
              <QuantityButton
                quantity={quantity}
                onChange={updateQuantity}
              />

              <div className="flex gap-4 items-center">
                <p>Dhs. {sub_total}</p>
                <button onClick={deleteItem}>
                  <CloseIcon />
                </button>
              </div>
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
