import { z } from "zod";

export const signupInputSchema = z.object({
  email: z.string().trim().email().max(254).transform((email) => email.toLowerCase()),
  robotIdea: z.string().trim().max(500).optional().transform((idea) => idea || undefined),
  website: z.string().max(120).optional(),
});

export type SignupInput = z.infer<typeof signupInputSchema>;

export type SignupResult =
  | { status: "joined" }
  | { status: "already_joined" }
  | { status: "unavailable"; message: string }
  | { status: "error"; message: string };

export const signupResultSchema = z.discriminatedUnion("status", [
  z.object({ status: z.literal("joined") }),
  z.object({ status: z.literal("already_joined") }),
  z.object({ status: z.literal("unavailable"), message: z.string() }),
  z.object({ status: z.literal("error"), message: z.string() }),
]);
