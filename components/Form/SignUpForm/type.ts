import { signUpTranslateType } from "@/types/signUpTranslateType/signUpTranslateType";
import { signUpSchema } from "@/utils/validation/signUpValidationSchemta";
import {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";
import type z from "zod";

export type TSsignUpSchema = z.infer<ReturnType<typeof signUpSchema>>;

export type signUpProps = {
  handleSubmit: UseFormHandleSubmit<TSsignUpSchema>;
  onSubmit: (data: TSsignUpSchema) => void;
  register: UseFormRegister<TSsignUpSchema>;
  errors: FieldErrors<TSsignUpSchema>;
  typedT: (key: keyof signUpTranslateType) => string;
};
