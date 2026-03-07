import { TSUpdateUserSchema } from "@/types/UserType.ts/type";
import { UseFormWatch } from "react-hook-form";

export type PasswordRulesProps ={
  watch: UseFormWatch<TSUpdateUserSchema>;
}