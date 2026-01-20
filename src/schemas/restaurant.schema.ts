import { z } from "zod";

export const MenuItemSchema = z.object({
  uuid:z.string(),
  id: z.number(),
  itemName: z.string(),
  price: z.number(),
  offerPrice: z.number(),
  thumbnail: z.string().nullable().optional(),
  isAvailable: z.boolean(),
});

export const MenuSchema = z.object({
  uuid:z.string(),
  id: z.number(),
  name: z.string(),
  menuItems: z.array(MenuItemSchema),
});

export const RestaurantSchema = z.object({
  uuid:z.string(),
  id: z.number(),
  name: z.string(),
  thumbnail: z.string().nullable().optional(),
  regionId: z.number().nullable(),
});

export const RestaurantDetailsSchema = RestaurantSchema.extend({
  menus: z.array(MenuSchema),
});

export type Restaurant = z.infer<typeof RestaurantSchema>;
export type RestaurantDetails = z.infer<typeof RestaurantDetailsSchema>;
export type MenuItem = z.infer<typeof MenuItemSchema>;
