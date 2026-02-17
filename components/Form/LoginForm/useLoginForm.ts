"use client";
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
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routesConfig";

export const useLogin = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSLoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: (response: AxiosResponse<LoginResponseType>) => {
      console.log(response, "response");
      reset();
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.token);
      router.push(ROUTES.NEWSFEED);
    },
    onError: (error: AxiosError<ErrorType>) => {
      console.log(error);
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
  };
};
