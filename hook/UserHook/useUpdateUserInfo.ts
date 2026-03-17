import { updateUserInfo } from "@/services/updateUserInfo";
import { TSUpdateUserSchema } from "@/types/UserType.ts/type";
import { GETUSERINFO_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { useRouter } from "next/router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateUserValidationSchema } from "@/utils/validation/updateUserValidationSchemta";
import { ErrorType } from "@/types";
import { useCallback, useState } from "react";
import { useTranslation } from "next-i18next";
import { ProfileTranslate } from "@/types/ProfileTranslateType/type";

export const useUpdateUserInfo = (onCancel: () => void) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const queryClient = useQueryClient();
  const [avatarPreview, setAvatarPreview] = useState<string>("");
  const router = useRouter();
  const { t } = useTranslation("profile");
  const typedT = t as (key: keyof ProfileTranslate) => string;

  const {
    register,
    formState: { errors },
    handleSubmit,
    watch,
    trigger,
    reset,
    setError
  } = useForm<TSUpdateUserSchema>({
    resolver: zodResolver(updateUserValidationSchema(t)),
  });

  const handleEditClick = async (field: keyof TSUpdateUserSchema, fieldValue: string | undefined) => {
    if (!fieldValue?.trim()) return;
  
    const isValid = await trigger(field);
    if (!isValid) return;
  
    if (field === "password") {
      const isConfirmValid = await trigger("password_confirmation");
      if (!isConfirmValid) return;
    }
  
    setShowConfirm(true);
  };

  const { mutate, isPending, isError, isSuccess } = useMutation({
    mutationFn: (data: TSUpdateUserSchema) =>
      updateUserInfo(router.locale ?? "en", data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GETUSERINFO_SHOW_QUERY_KEY],
      });
      reset()
      setAvatarPreview("");
      onCancel();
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

  const onSubmit = (data: TSUpdateUserSchema) => {
    mutate(data);
  };

  const handleCancel = useCallback(() => {
    reset();
    setAvatarPreview("");
    onCancel();
}, [reset, onCancel]);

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
    showConfirm,
    handleEditClick,
    reset,
    avatarPreview,
    setAvatarPreview,
    typedT,
    handleCancel,
    setError
  };
};
