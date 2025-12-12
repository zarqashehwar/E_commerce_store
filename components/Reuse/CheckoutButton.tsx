"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import React from "react";

export default function CheckoutButton({ amount, cartId,userId }: any) {

  return (
    <Link  href={`/checkout/${cartId}`} >
      <Button size="lg"  >
          <ShoppingCart /> Checkout
        </Button>
        </Link>
  );
}
