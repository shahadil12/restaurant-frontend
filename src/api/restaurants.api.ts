import {
  RestaurantDetails,
  RestaurantDetailsSchema,
  RestaurantSchema,
} from "../schemas/restaurant.schema";
import { api } from "./baseApi";

import { z } from "zod";

export const restaurantApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getRestaurants: builder.query<
      { list: z.infer<typeof RestaurantSchema>[]; length: number },
      { limit?: number; offset?: number }
    >({
      query: ({ limit = 10, offset = 1 }) => ({
        url: "/restaurant",
        params: { limit, offset },
      }),
      transformResponse: (response: unknown) => {
        return z
          .object({
            list: z.array(RestaurantSchema),
            length: z.number(),
          })
          .parse(response);
      },
    }),

    getRestaurantByUuid: builder.query<RestaurantDetails, string>({
      query: (uuid) => `/restaurant/${uuid}`,
    }),
  }),
});

export const { useGetRestaurantsQuery, useGetRestaurantByUuidQuery } =
  restaurantApi;
