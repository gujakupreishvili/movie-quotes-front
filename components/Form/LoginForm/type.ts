import { loginSchema } from "@/utils/validation/loginValidationSchema";
import type z from "zod";


export type TSLoginSchema = z.infer<typeof loginSchema>;