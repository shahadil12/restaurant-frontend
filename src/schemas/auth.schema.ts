import { z } from "zod";

export const LoginRequestSchema = z.object({
  userName: z.string().min(1),
  password: z.string().min(1),
});

export const UserSchema = z.object({
  id: z.number(),
  userName: z.string(),
  roleName: z.string(),
  regionName: z.string(),
  allowedFeatures:z.array(z.string())
});

export const LoginResponseSchema = z.object({
  token: z.string(),
  user: UserSchema,
});

export type User = z.infer<typeof UserSchema>;
export type LoginRequest = z.infer<typeof LoginRequestSchema>;
export type LoginResponse = z.infer<typeof LoginResponseSchema>;
