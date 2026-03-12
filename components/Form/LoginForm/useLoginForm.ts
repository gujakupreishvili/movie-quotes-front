import { useForm } from "react-hook-form";
import type { AxiosError, AxiosResponse } from "axios";
import { useState } from "react";
import { TSLoginSchema } from "./type";
import { loginSchema } from "@/utils/validation/loginValidationSchema";
import { loginRequest } from "@/services/loginReques";
import { STORAGE_KEYS } from "@/config/storageKeys";
import { useMutation } from "@tanstack/react-query";
import { ErrorType, LoginResponseType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/router";
import { ROUTES } from "@/config/routesConfig";
import { useTranslation } from "next-i18next";
import { loginTransalteType } from "@/types/loginTranslateType/loginTranslateType";

export const useLogin = () => {
  const { t } = useTranslation("auth");
  const typedT = t as (key: keyof loginTransalteType) => string;
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError
  } = useForm<TSLoginSchema>({
    resolver: zodResolver(loginSchema(t)),
  });

  const loginMutation = useMutation({
    mutationFn: (data: TSLoginSchema & { remember_me: boolean }) => 
      loginRequest(router.locale || "en", data),
    onSuccess: (response: AxiosResponse<LoginResponseType>) => {
      reset();
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.token);
      router.push(ROUTES.NEWSFEED, undefined, { locale: router.locale });
    },
    onError: (error: AxiosError<ErrorType>) => {
      const message = error.response?.data?.errors?.login?.[0];
      setError("root", { message });
    },
  });

  const onSubmit = (data: TSLoginSchema) => {
    const loginData = {
      ...data,
      remember_me: rememberMe,
    };
    loginMutation.mutate(loginData);
  };
  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    isLoading: loginMutation.isPending,
    isError: loginMutation.isError,
    error: loginMutation.error,
    rememberMe,
    setRememberMe,
    typedT,
    setError
  };
};
