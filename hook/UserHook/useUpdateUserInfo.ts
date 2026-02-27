import { updateUserInfo } from "@/services/updateUserInfo";
import { TSUpdateUserSchema } from "@/types/UserType.ts/type";
import { GETUSERINFO_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { useRouter } from "next/router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateUserValidationSchema } from "@/utils/validation/updateUserValidationSchemta";
import { ErrorType } from "@/types";
import { useState } from "react";

export const useUpdateUserInfo = (onCancel: () => void) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const queryClient = useQueryClient();
  const router = useRouter();

  const {
    register,
    formState: { errors },
    handleSubmit,
    watch
  } = useForm<TSUpdateUserSchema>({
    resolver: zodResolver(updateUserValidationSchema),
  });

  const { mutate, isPending, isError, isSuccess } = useMutation({
    mutationFn: (data: TSUpdateUserSchema) =>
      updateUserInfo(router.locale ?? "en", data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GETUSERINFO_SHOW_QUERY_KEY],
      });
      onCancel();
    },

    onError: (error: ErrorType) => {
      console.log(error?.response?.data, "errror");
    },
  });

  const onSubmit = (data: TSUpdateUserSchema) => {
    mutate(data);
  };

  return {
    register,
    handleSubmit,
    onSubmit,
    errors,
    isPending,
    isError,
    isSuccess,
    watch,
    setShowConfirm,
    showConfirm
  };
};
