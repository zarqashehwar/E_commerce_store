import Checkout from "@/components/pages/checkout/checkout";
import { permanentRedirect } from "next/navigation";
export default async function CheckoutPage({params}:{params: {cartId: string}}) {
  const { cartId } = await params;

  const cartRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/${cartId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!cartRes.ok) {
      return permanentRedirect("/");
  }
  const cartData = await cartRes.json();
  const cart = cartData?.data?.cart;
  
  const checkoutRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/checkout-session/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: cart.total_price_after_gst,
      cartId,
      userId: cart.user._id,
    }),
  });
  console.log(checkoutRes , "Cart iss");

  if (!checkoutRes.ok) {
    throw new Error("Failed to create checkout session");
  }
  const session = await checkoutRes.json();
  session.cartId = cartId
  return (
  <div className="padding-x padding-y flex ">
 <Checkout session = {session } />
    </div>
  )
 
}
