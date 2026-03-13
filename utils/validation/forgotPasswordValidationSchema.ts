import { z } from "zod";
import { TFunction } from 'i18next'
export const forogotPasswordSchema = (t: TFunction) => z.object({
  email: z.string().min(1, t('ForgotPassword.email_required')).email(t('ForgotPassword.email_invalid')),
});
