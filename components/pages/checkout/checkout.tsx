"use client";

import { useForm, FormProvider, useWatch } from "react-hook-form";
import PaymentMethod from "./payment/payment-method";
import DeliveryForm from "./Shipping";
import { useRef } from "react";
import BillingMethod from "./billing-method";
import EmailForm from "./Contact";
import { CheckoutFormData, checkoutSchema } from "@/lib/schema/checkout-schema";
 import { zodResolver } from "@hookform/resolvers/zod";
import AutoSubmitButton from "@/components/Reuse/checkout-button";
import { CardFormRef } from "@/types";
import {z} from "zod";

type Order = {
  billing_address: CheckoutFormData['billing']['billingAddress'] | CheckoutFormData['shippingAddress'];
  shipping_address: CheckoutFormData['shippingAddress'];
  cart: string;
  contact: CheckoutFormData['contact'];
  payment: string;
};
export default function CheckoutPage({session}:{session:any}) {
const methods = useForm<z.infer<typeof checkoutSchema>>({
  resolver: zodResolver(checkoutSchema),
   defaultValues: {
    contact: {
      email: "",
      offers: false,  
    },
    shippingAddress: {
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      emirate: "",
      country: "",
      phone: "",
      company: "",
      apartment: "",
    },
    billing: {
      billingType: "billing-as-shipping",
      billingAddress: {
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      emirate: "",
      country: "",
      phone: "",
      company: "",
      apartment: "",   // <— MUST be an empty string, not undefined
      }
    },
    payment: {
      method: 'cod',
    },
  },
  });
 
 const cardFormRef = useRef<CardFormRef | null>(null);
  const paymentMethod = useWatch({
  control: methods.control,
  name: "payment.method",
});

const onSubmit = async (data:z.infer<typeof checkoutSchema>) => {

  const cartInfo = session.cartId;
  const { billing, payment, shippingAddress,contact } = data;

let order: Partial<Order> = {};


  // 1: Billing address
  if (billing.billingType === "different-billing") {
    order.billing_address = billing.billingAddress;
  } else {
    order.billing_address = shippingAddress;
  }

  // 2: Shipping address
  order.shipping_address = shippingAddress;
  order.cart = cartInfo;     // CORRECT
  order.contact = contact;

  // 4: Payment Method
  if (payment.method === "stripe-payment") {
    order.payment = "online";
  } else if (payment.method === "cod") {
    order.payment = "COD";
  } else {
    order.payment = "card";
  }

  // 5: Make API request
 const res =  await fetch(`${process.env.NEXT_PUBLIC_API_URL}/order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "69420", // bypass Ngrok warning
    },
    body: JSON.stringify(order)
  });
  console.log(res,"Res is correct");
  

  // 6: Payment handling switch
  switch (payment.method) {
    case "stripe-payment":
      return await cardFormRef.current?.formSubmit();

    case "cod":
    case "card-on-delivery":
      return; // Order already created above

    case "pay-apple-google-pay":
      // return handleWalletPay(data);

    default:
      alert("Select a payment method");
  }
};


  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-8">
        <EmailForm />
        <DeliveryForm />
        <PaymentMethod  session={session} cardFormRef={cardFormRef} />
       { paymentMethod !== "stripe-payment" &&  <BillingMethod/>}
        <AutoSubmitButton />
      </form>
    </FormProvider>
  );
}
