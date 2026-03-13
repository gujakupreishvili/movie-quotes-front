import { resetPasswordRequest } from "@/services/resetPasswordRequest";
import type { ErrorType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { TSresetPasswordSchema } from "./type";
import { resetPasswordSchema } from "@/utils/validation/resetPasswordValidationSchema";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "next-i18next";
import { resetPasswordTranslateType } from "@/types/ResetPasswordTranslateType/ResetPasswordTranslateType";
import { useCheckScreen } from "@/hook/useCheckScreen";

export const useResetPasswordForm = () => {
  const { t } = useTranslation("auth");
  const typedT = (key: keyof resetPasswordTranslateType) =>t(`ResetPassword.${key}`);
  const [send, setSend] = useState(false);
  const searchParams = useSearchParams();
  const {isDesktop} = useCheckScreen()

  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSresetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema(t)),
  });

  const resetPasswordMutation = useMutation({
    mutationFn: resetPasswordRequest,
    onSuccess: () => {
      reset();
      setSend(true);
    },
    onError: (error: AxiosError<ErrorType>) => {
      console.log(error);
    },
  });

  const onSubmit = (data: TSresetPasswordSchema) => {
    resetPasswordMutation.mutate({
      password: data.password,
      confirmPassword: data.confirmPassword,
      token: token || "",
      email: email || "",
    });
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    send,
    typedT,
    isDesktop
  };
};
