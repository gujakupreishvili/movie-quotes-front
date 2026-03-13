import { z } from "zod";
import { TFunction } from 'i18next'

export const resetPasswordSchema = (t: TFunction) => z
  .object({
    password: z.string()
      .min(1, t('ResetPassword.password_required'))
      .min(8, t('ResetPassword.password_min'))
      .max(15, t('ResetPassword.password_max')),
    confirmPassword: z.string().min(1, t('ResetPassword.confirm_password_required')),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: t('ResetPassword.passwords_not_match'),
    path: ["confirmPassword"],
  });