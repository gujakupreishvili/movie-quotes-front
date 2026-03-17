import { useUpdateUserInfo } from "@/hook/UserHook/useUpdateUserInfo";
import { GETUSERINFO_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getUserInfo } from "@/services/getUserInfo";
import { User } from "@/types/UserType.ts/type";
import { useQuery } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { useState, useCallback } from "react";
import { useAuth } from "../useAuth";

export const useGetUserInfo = () => {
  const [activeEdit, setActiveEdit] = useState
   < "username" | "email" | "password" | null
  >(null);

  const [activeEdits, setActiveEdits] = useState
   < Set<"username" | "email" | "password">
  >(new Set());

  const { isAuth } = useAuth();

  const { data } = useQuery<AxiosResponse<User>>({
    queryKey: [GETUSERINFO_SHOW_QUERY_KEY],
    queryFn: () => getUserInfo(),
    enabled: !!isAuth,
  });

  const handleCancelAll = useCallback(() => {
    setActiveEdits(new Set());
    setActiveEdit(null);
  }, []);

  const {
    onSubmit,
    handleSubmit,
    register,
    errors,
    reset,
    avatarPreview,
    setAvatarPreview,
    watch,
    typedT,
    handleCancel,
  } = useUpdateUserInfo(handleCancelAll); 

  const handleSetActiveEdit = (field: "username" | "email" | "password") => {
    setActiveEdit(field);
  };

  const handleCancelEdit = () => {
    setActiveEdit(null);
  };

  const handleSetActiveEditDesktop = (
    field: "username" | "email" | "password"
  ) => {
    setActiveEdits((prev) => new Set(prev).add(field));
  };

  const isEditing = (field: "username" | "email" | "password") =>
    activeEdits.has(field);

  const getLabel = (field: "username" | "email" | "password") => {
    if (field === "username") return typedT("enternewUserName");
    if (field === "email") return typedT("enternewEmail");
    return typedT("enternewPassword");
  };

  const getField = (field: "username" | "email" | "password") => {
    if (field === "username") return "name";
    if (field === "email") return "email";
    return "password";
  };

  const loginWithGoogle = !!data?.data.google_id;
  const showButtons = activeEdits.size > 0 || !!avatarPreview;

  return {
    data,
    loginWithGoogle,
    activeEdit,
    handleSetActiveEdit,
    handleCancelEdit,
    isEditing,
    handleSetActiveEditDesktop,
    handleCancelAll,
    handleCancel,
    activeEdits,
    getLabel,
    getField,
    onSubmit,
    handleSubmit,
    register,
    errors,
    avatarPreview,
    setAvatarPreview,
    showButtons,
    watch,
    typedT,
   
  };
};
