import { api } from "./baseApi";
import {
  OrderSchema,
  OrderListResponseSchema,
  Order,
  OrderListResponse,
} from "@/src/schemas/order.schema";

export const orderApi = api.injectEndpoints({
  endpoints: (builder) => ({
    /* -------- Create Order -------- */
    createOrder: builder.mutation<
      boolean,
      {
        items: {
          menuItemUuid: string;
          quantity: number;
        }[];
      }
    >({
      query: (body) => ({
        url: "/order",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Order"],
    }),

    /* -------- Get Orders -------- */
    getOrders: builder.query<
      OrderListResponse,
      { limit?: number; offset?: number }
    >({
      query: ({ limit = 10, offset = 0 }) => ({
        url: "/order",
        params: { limit, offset },
      }),
      transformResponse: (res: unknown) =>
        OrderListResponseSchema.parse(res),
      providesTags: ["Order"],
    }),

    /* -------- Get Order by UUID -------- */
    getOrderByUuid: builder.query<Order, string>({
      query: (uuid) => `/order/${uuid}`,
      transformResponse: (res: unknown) => OrderSchema.parse(res),
      providesTags: (_r, _e, uuid) => [{ type: "Order", id: uuid }],
    }),

    /* -------- Cancel Order -------- */
    cancelOrder: builder.mutation<boolean, { uuid: string }>({
      query: ({ uuid }) => ({
        url: `/order/${uuid}/cancel`,
        method: "PATCH",
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useGetOrdersQuery,
  useGetOrderByUuidQuery,
  useCancelOrderMutation,
} = orderApi;
