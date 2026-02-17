import { signUpSchema } from "@/utils/validation/signUpValidationSchemta";
import {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";
import type z from "zod";

export type TSsignUpSchema = z.infer<typeof signUpSchema>;

export type signUpProps = {
  handleSubmit: UseFormHandleSubmit<TSsignUpSchema>;
  onSubmit: (data: TSsignUpSchema) => void;
  register: UseFormRegister<TSsignUpSchema>;
  errors: FieldErrors<TSsignUpSchema>;
};
