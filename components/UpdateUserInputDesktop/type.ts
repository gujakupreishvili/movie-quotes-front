import { TSUpdateUserSchema } from "@/types/UserType.ts/type";
import { FieldErrors, UseFormRegister } from "react-hook-form";

export type UpdateUserInputDesktopProps = {
  lable: string;
  field: 'name' | 'email' | 'password';
  register: UseFormRegister<TSUpdateUserSchema>;
  errors: FieldErrors<TSUpdateUserSchema>;
}