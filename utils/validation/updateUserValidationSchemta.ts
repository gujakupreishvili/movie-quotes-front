import { z } from "zod";
import { TFunction } from "i18next";

export const updateUserValidationSchema = (t: TFunction) =>
  z
    .object({
      name: z.string().min(3, t("name_min")).optional(),

      email: z.string().email(t("email_invalid")).optional(),

      password: z
        .string()
        .min(8, t("password_min"))
        .max(15, t("password_max"))
        .optional(),

      password_confirmation: z.string().optional(),

      avatar: z
        .custom<FileList>(
          (val) => val instanceof FileList || typeof window === "undefined",
          t("avatar_invalid")
        )
        .refine(
          (files) =>
            !files || files.length === 0 || files[0]?.type.startsWith("image/"),
          {
            message: t("avatar_image_only"),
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
        message: t("password_confirmation_mismatch"),
        path: ["password_confirmation"],
      }
    );
