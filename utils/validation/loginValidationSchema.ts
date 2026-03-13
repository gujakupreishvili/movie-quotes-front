import {z} from 'zod'
import { TFunction } from 'i18next'
export  const loginSchema = (t: TFunction) => z.object({
  login: z.string().min(3, t('login_required')),
  password: z.string().min(8, t('password_min')),
  remember_me: z.boolean().optional(),
})