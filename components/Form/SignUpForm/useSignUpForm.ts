import { signUpRequest } from "@/services/signUpRequest";
import type { ErrorType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { TSsignUpSchema } from "./type";
import { signUpSchema } from "@/utils/validation/signUpValidationSchemta";
import { useState } from "react";
import { useTranslation } from "next-i18next";
import { signUpTranslateType } from "@/types/signUpTranslateType/signUpTranslateType";
import { useRouter } from "next/router";
import { useCheckScreen } from "@/hook/useCheckScreen";

export const useSignUpForm = () => {
  const { t } = useTranslation("auth");
  const typedT = (key: keyof signUpTranslateType) => t(`SignUp.${key}`);
  const [send, setSend] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<TSsignUpSchema>({
    resolver: zodResolver(signUpSchema(t)),
  });
  const { isDesktop } = useCheckScreen();
  const SignUpMutation = useMutation({
    mutationFn: (data: TSsignUpSchema) => signUpRequest(data, router.locale),
    onSuccess: () => {
      reset();
      setSend(true);
    },
    onError: (error: ErrorType) => {
      const errors = error?.response?.data?.errors;

      if (errors?.name) {
        setError("name", { message: errors.name[0] });
      } else if (errors?.email) {
        setError("email", { message: errors.email[0] });
      } else if (errors?.password) {
        setError("password", { message: errors.password[0] });
      }
    },
  });
  const onSubmit = (data: TSsignUpSchema) => {
    SignUpMutation.mutate(data);
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    send,
    typedT,
    isDesktop,
  };
};
