import { PasswordRulesProps } from "./type";

export const usePasswordRules = ({watch}: PasswordRulesProps) => {
  const password = watch("password");
  const isMinLength = (password?.length ?? 0) >= 8;
  const isMaxLength = (password?.length ?? 0) <= 15;

  return {
    isMinLength,
    isMaxLength
  }

}