import { useState } from "react";

export function usePasswordToggle(initialType: string) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    initialType === "password"
      ? showPassword
        ? "text"
        : "password"
      : initialType;

  const togglePassword = () => setShowPassword((prev) => !prev);

  return { inputType, togglePassword, showPassword };
}
