// import type { resetPasswordSchema } from "@/utils/validation";
// import type z from "zod";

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
};
