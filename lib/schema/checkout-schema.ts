import { z } from "zod";
const contactSchema = z.object({
  email: z.string()
    .min(1, "Email is required")
    .email("Please enter a valid email"),
  offers: z.boolean(),
});
const addressSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  company: z.string().optional(),
  address: z.string().min(1, "Address is required"),
  apartment: z.string().optional(),
  city: z.string().min(1, "City is required"),
  emirate: z.string().min(1, "Emirate is required"),
  country: z.string().min(1, "Country is required"),
  phone: z.string().min(10, "Phone number is invalid"),
});
const billingMethodSchema = z.object({
  billingType: z.enum([
    "billing-as-shipping",
    "different-billing",
  ]),
  billingAddress: addressSchema.optional(),
})
.refine(
  (data) =>
    data.billingType === "billing-as-shipping" ||
    (data.billingType === "different-billing" && !!data.billingAddress),
  {
    message: "Billing address is required",
    path: ["billingAddress"],
  }
);
const paymentMethodSchema = z.object({
  method: z.enum([
    "stripe-payment",
    "cod",
    "card-on-delivery",
    "pay-apple-google-pay",
  ]),
});
const stripeSchema = z.object({
  stripePaymentIntentId: z.string().optional(),
  stripeClientSecret: z.string().optional(),
  // You can add more if needed
});


export const checkoutSchema = z.object({

  contact: contactSchema,

  shippingAddress: addressSchema,

  billing: billingMethodSchema,

  shippingMethod: z.enum(["home-delivery", "pickup"]).optional(),

  payment: paymentMethodSchema,

  // stripe: stripeSchema.optional(),

})

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
