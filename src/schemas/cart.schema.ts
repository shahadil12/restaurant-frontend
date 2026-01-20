import { z } from "zod";

export const CartMenuItemSchema = z.object({
  uuid: z.string(),
  itemName: z.string(),
  price: z.coerce.number(),
  offerPrice: z.coerce.number(),
  thumbnail: z.string().nullable().optional(),
});

export const CartItemSchema = z.object({
  uuid: z.string(),
  quantity: z.number(),
  menuItem: CartMenuItemSchema,
});

export const CartSchema = z.object({
  uuid: z.string(),
  status: z.enum(["ACTIVE", "CHECKED_OUT"]),
  items: z.array(CartItemSchema),
});

export type Cart = z.infer<typeof CartSchema>;
export type CartItem = z.infer<typeof CartItemSchema>;
