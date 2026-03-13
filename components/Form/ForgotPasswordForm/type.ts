import { forgotPasswordTranslateType } from "@/types/ForgotPasswordTranslateType/ForgotPasswordTranslateType";
import { forogotPasswordSchema } from "@/utils/validation/forgotPasswordValidationSchema";
import {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";
import type z from "zod";

export type TSforgotPasswordSchema = z.infer<ReturnType<typeof forogotPasswordSchema>>;

export type forgotPasswordProps = {
  handleSubmit: UseFormHandleSubmit<TSforgotPasswordSchema>;
  onSubmit: (data: TSforgotPasswordSchema) => void;
  register: UseFormRegister<TSforgotPasswordSchema>;
  errors: FieldErrors<TSforgotPasswordSchema>;
  typedT: (key: keyof forgotPasswordTranslateType) => string;
};
