import { useRef } from "react";
import { UseAvatarUploadDesktopProps } from "./type";
import { useTranslation } from "react-i18next";
import { ProfileTranslate } from "@/types/ProfileTranslateType/type";

export const useAvatarUploadDesktop = ({
  onFileChange,
  register,
}: UseAvatarUploadDesktopProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const { ref, onChange, ...rest } = register("avatar");
  const { t } = useTranslation("profile");
  const typedT = t as (key: keyof ProfileTranslate) => string;


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileChange(file);
    onChange(e);
  };

  const registerRef = (e: HTMLInputElement | null) => {
    ref(e);
    inputRef.current = e;
  };

  const openFilePicker = () => inputRef.current?.click();

  return {
    inputRef,
    rest,
    handleFileChange,
    registerRef,
    openFilePicker,
    typedT
  };
};
