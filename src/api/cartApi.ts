import { api } from "./baseApi";
import { CartSchema, Cart } from "@/src/schemas/cart.schema";

export const cartApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getActiveCart: builder.query<Cart, void>({
      query: () => "/cart/active",
      transformResponse: (res: unknown) =>
        CartSchema.parse(res),
      providesTags: ["Cart"],
    }),

    addItemToCart: builder.mutation<
      boolean,
      { menuItemUuid: string; quantity: number }
    >({
      query: (body) => ({
        url: "/cart/item",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),

    updateCartItem: builder.mutation<
      boolean,
      { cartItemUuid: string; quantity: number }
    >({
      query: ({ cartItemUuid, quantity }) => ({
        url: `/cart/item/${cartItemUuid}`,
        method: "PATCH",
        body: { quantity },
      }),
      invalidatesTags: ["Cart"],
    }),

    removeCartItem: builder.mutation<
      boolean,
      { cartItemUuid: string }
    >({
      query: ({ cartItemUuid }) => ({
        url: `/cart/item/${cartItemUuid}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),

    clearCart: builder.mutation<
      boolean,
      { cartUuid: string }
    >({
      query: ({ cartUuid }) => ({
        url: `/cart/${cartUuid}/items`,
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),
  }),
});

export const {
  useGetActiveCartQuery,
  useAddItemToCartMutation,
  useUpdateCartItemMutation,
  useRemoveCartItemMutation,
  useClearCartMutation,
} = cartApi;
