
import { updateUserValidationSchema } from "@/utils/validation/updateUserValidationSchemta";
import type z from "zod";
export type User = {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  google_id: string | null;
  avatar: string;
  created_at: string;
  updated_at: string;
};

export type TSUpdateUserSchema = z.infer<ReturnType<typeof updateUserValidationSchema>>;