import { signUpRequest } from "@/services/signUpRequest";
import type { ErrorType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { TSsignUpSchema } from "./type";
import { signUpSchema } from "@/utils/validation/signUpValidationSchemta";
import { useState } from "react";

export const useSignUpForm = () => {
  const [send, setSend] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSsignUpSchema>({
    resolver: zodResolver(signUpSchema),
  });
  const SignUpMutation = useMutation({
    mutationFn: signUpRequest,
    onSuccess: () => {
      reset();
      setSend(true)
    },
    onError: (error: any) => {
      console.log(error.response.data);
    },
  });
  const onSubmit = (data: TSsignUpSchema) => {
    SignUpMutation.mutate(data);
    console.log(data,"data")
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    send
  };
};
