import { resetPasswordTranslateType } from "@/types/ResetPasswordTranslateType/ResetPasswordTranslateType";
import {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";

export type TSresetPasswordSchema = {
  password: string;
  confirmPassword: string;
  token?: string;
  email?: string;
  password_confirmation?: string;
};

export type resetPasswordProps = {
  handleSubmit: UseFormHandleSubmit<TSresetPasswordSchema>;
  onSubmit: (data: TSresetPasswordSchema) => void;
  register: UseFormRegister<TSresetPasswordSchema>;
  errors: FieldErrors<TSresetPasswordSchema>;
  typedT: (key: keyof resetPasswordTranslateType) => string;
};
