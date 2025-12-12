"use client";

import useSWR from "swr";
import CartCard from "@/components/pages/Cart/cart-card";
import CheckoutButton from "@/components/Reuse/CheckoutButton";
import { fetcher } from "@/utils/fetcher";
import { CartItem } from "@/types";

export default function CartPage() {
  const { data, error, isLoading, mutate } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}/cart`,
    fetcher
  );

  if (isLoading) return <p>Loading...</p>;
  if (error)
    return (
      <div className="w-full h-[250px] grid place-content-center">
        Failed to load cart
      </div>
    );

  const cart = data?.data?.cart || null;
  const items = data?.data?.items || [];
  const isEmpty = !cart || items.length === 0;
  if (isEmpty)
    return (
      <div className="w-full h-[250px] grid place-content-center text-gray-600">
        No items in your cart
      </div>
    );


  return (
    <section className="padding-x padding-y">
      <header className="flex flex-row items-start w-full mb-6 gap-4">
        {/* Header Left */}
        <div className="flex-1 flex flex-col sm:flex-row gap-0">
          <h1 className="section-title text-start m-0">Your Cart</h1>

          <div className="sm:ml-auto flex flex-row gap-1 sm:gap-0 sm:flex-col justify-start items-start sm:items-end">
            <h3 className="font-light text-xs text-gray-600">Subtotal</h3>
            <p className="font-normal text-xs sm:text-base md:text-xl leading-tight">
              Dhs. {cart?.total_price}
            </p>
          </div>
        </div>

        {/* Checkout Button */}
        <CheckoutButton
          amount={cart?.total_price_after_gst}
          cartId={cart?._id}
          userId={cart?.user?._id}
        />
      </header>

      {/* Cart Items */}
      <div>
        {items.map((item:CartItem) => (
          <CartCard key={item._id} item={item} mutate={mutate} />
        ))}
      </div>
    </section>
  );
}
