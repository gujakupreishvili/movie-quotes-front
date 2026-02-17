import { z } from "zod";
export const forogotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});
