import {z} from 'zod'
export  const loginSchema = z.object({
  login: z.string().min(3, "Email or username is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  remember_me: z.boolean().optional(),
})