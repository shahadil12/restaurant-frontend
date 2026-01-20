import { z } from "zod";

/* ---------- COD ---------- */
export const CODDetailsSchema = z.object({
  type: z.literal("COD"),
  deliveryAddress: z.object({
    line1: z.string(),
    line2: z.string().optional(),
    city: z.string(),
    state: z.string(),
    pincode: z.string(),
    country: z.string(),
  }),
  contact: z.object({
    name: z.string(),
    phone: z.string(),
  }),
  instructions: z.string().optional(),
});

/* ---------- UPI ---------- */
export const UPIDetailsSchema = z.object({
  type: z.literal("UPI"),
  upiId: z.string(),
  provider: z.string().optional(),
  verified: z.boolean().optional(),
  lastUsedAt: z.string().optional(),
});

/* ---------- CARD ---------- */
export const CardDetailsSchema = z.object({
  type: z.literal("CARD"),
  cardType: z.enum(["DEBIT", "CREDIT"]),
  brand: z.string(),
  last4: z.string(),
  expiryMonth: z.string(),
  expiryYear: z.string(),
  cardHolderName: z.string().optional(),
  issuer: z.string().optional(),
  tokenized: z.boolean().optional(),
});

/* ---------- UNION ---------- */
export const PaymentDetailsSchema = z.discriminatedUnion("type", [
  CODDetailsSchema,
  UPIDetailsSchema,
  CardDetailsSchema,
]);

/* ---------- PAYMENT METHOD ---------- */
export const PaymentMethodSchema = z.object({
  uuid: z.string(),
  paymentName: z.string(),
  details: PaymentDetailsSchema,
});

/* ---------- LIST RESPONSE ---------- */
export const PaymentMethodListResponseSchema = z.object({
  length: z.number(),
  list: z.array(PaymentMethodSchema),
});

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>;
export type PaymentMethodListResponse = z.infer<
  typeof PaymentMethodListResponseSchema
>;