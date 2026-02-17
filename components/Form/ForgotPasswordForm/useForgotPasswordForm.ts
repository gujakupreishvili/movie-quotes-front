import { forgotPasswordRequest } from "@/services/forgotPasswordRequest";
import type { ErrorType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { TSforgotPasswordSchema } from "./type";
import { forogotPasswordSchema } from "@/utils/validation/forgotPasswordValidationSchema";
import { useState } from "react";

export const useForgotPassword = () => {
  const [send, setSend] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSforgotPasswordSchema>({
    resolver: zodResolver(forogotPasswordSchema),
  });

  const ForgotPasswordMutation = useMutation({
    mutationFn: forgotPasswordRequest,
    onSuccess: () => {
      reset();
      setSend(true)
    },
    onError: (error: AxiosError<ErrorType>) => {
      console.log(error);
    },
  });

  const onSubmit = (data: TSforgotPasswordSchema) => {
    ForgotPasswordMutation.mutate(data);
  };
  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    send
  };
};
