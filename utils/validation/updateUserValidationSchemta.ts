import { z } from "zod";
export const updateUserValidationSchema = z
  .object({
    name: z.string().optional(),

    email: z.string().email().optional(),

    password: z.string().min(8).max(15).optional(),

    password_confirmation: z.string().optional(),

    avatar: z
      .custom<FileList>(
        (val) => val instanceof FileList || typeof window === "undefined"
      )
      .refine(
        (files) =>
          !files || files.length === 0 || files[0]?.type.startsWith("image/"),
        "Only image format is allowed"
      )
      .optional(),
  })
  .refine(
    (data) => {
      if (data.password) {
        return (
          !!data.password_confirmation &&
          data.password === data.password_confirmation
        );
      }
      return true;
    },
    {
      message: "Password confirmation is required and must match",
      path: ["password_confirmation"],
    }
  );
