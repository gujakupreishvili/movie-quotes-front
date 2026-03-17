import { z } from "zod";
import { TFunction } from "i18next";

export const signUpSchema = (t: TFunction) =>
  z
    .object({
      name: z.string().min(1, t("SignUp.name_required")).max(15, t("SignUp.name_must_be_15_characters")),
      email: z
        .string()
        .min(1, t("SignUp.email_required"))
        .email(t("SignUp.email_invalid")),
      password: z
        .string()
        .min(1, t("SignUp.password_required"))
        .min(8, t("SignUp.password_min"))
        .max(15, t("SignUp.password_max")),
      password_confirmation: z
        .string()
        .min(1, t("SignUp.confirm_password_required")),
    })
    .refine((data) => data.password === data.password_confirmation, {
      message: t("SignUp.passwords_not_match"),
      path: ["password_confirmation"],
    });
