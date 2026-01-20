import { z } from "zod";

export const OrderItemSchema = z.object({
  uuid: z.string(),
  quantity: z.number(),
  priceSnapshot: z.coerce.number(), // decimal → string → number
  menuItem: z.object({
    uuid: z.string(),
    itemName: z.string(),
  }),
});

export const OrderSchema = z.object({
  uuid: z.string(),
  status: z.enum(["CREATED", "PLACED", "CANCELLED"]),
  totalAmount: z.coerce.number(),
  createdAt: z.string(),
  items: z.array(OrderItemSchema),
});

export const OrderListResponseSchema = z.object({
  length: z.number(),
  list: z.array(OrderSchema),
});

export type Order = z.infer<typeof OrderSchema>;
export type OrderListResponse = z.infer<
  typeof OrderListResponseSchema
>;