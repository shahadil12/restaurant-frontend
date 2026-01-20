import { api } from "./baseApi";
import {
  LoginRequest,
  LoginResponse,
  LoginResponseSchema,
} from "@/src/schemas/auth.schema";

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      transformResponse: (response: unknown) => {
        return LoginResponseSchema.parse(response);
      },
    }),
  }),
});

export const { useLoginMutation } = authApi;
