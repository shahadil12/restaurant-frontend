import { api } from "./baseApi";
import {
    PaymentMethodListResponse,
  PaymentMethodListResponseSchema,
} from "@/src/schemas/payment.schema";

export const paymentApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getPaymentMethods: builder.query<PaymentMethodListResponse, void>({
      query: () => "/payment-method",
      transformResponse: (res: unknown) =>{
        return PaymentMethodListResponseSchema.parse(res)}
    }),

    updatePaymentMethod: builder.mutation<
      boolean,
      { uuid: string; details: string }
    >({
      query: ({ uuid, details }) => ({
        url: `/payment-method/${uuid}`,
        method: "PATCH",
        body: { details },
      }),
    }),
  }),
});

export const { useGetPaymentMethodsQuery, useUpdatePaymentMethodMutation } =
  paymentApi;
