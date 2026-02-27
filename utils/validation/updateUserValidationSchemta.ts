import { z } from "zod";

export const updateUserValidationSchema = z
  .object({
    name: z
      .string()
      .min(3, "Name must be at least 3 characters")
      .optional(),

    email: z
      .string()
      .email("Please enter a valid email address")
      .optional(),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(15, "Password must not exceed 15 characters")
      .optional(),

    password_confirmation: z
      .string()
      .optional(),

    avatar: z
      .custom<FileList>(
        (val) =>
          val instanceof FileList || typeof window === "undefined",
        "Invalid file input"
      )
      .refine(
        (files) =>
          !files ||
          files.length === 0 ||
          files[0]?.type.startsWith("image/"),
        {
          message: "Only image format is allowed",
        }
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