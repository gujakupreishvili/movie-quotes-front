import { useEffect, useRef, useState } from "react";
import { updateUserInfo } from "@/services/updateUserInfo";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { GETUSERINFO_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { useRouter } from "next/router";
import { TSUpdateUserSchema } from "@/types/UserType.ts/type";
import { useTranslation } from "next-i18next";
import { ProfileTranslate } from "@/types/ProfileTranslateType/type";

export const useAvatarUpload = (currentAvatar: string) => {
  const [preview, setPreview] = useState<string>(currentAvatar);
  const inputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  const router = useRouter();
  const { t } = useTranslation("profile");
  const typedT = t as (key: keyof ProfileTranslate) => string;

  useEffect(() => {
    if (currentAvatar) {
      setPreview(currentAvatar);
    }
  }, [currentAvatar]);

  const { mutate, isPending } = useMutation({
    mutationFn: (file: File) => {
      return updateUserInfo(router.locale ?? "en", {
        avatar: (() => {
          const dt = new DataTransfer();
          dt.items.add(file);
          return dt.files;
        })(),
      } as TSUpdateUserSchema);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GETUSERINFO_SHOW_QUERY_KEY] });
    },
    onError: () => {
      setPreview(currentAvatar);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    mutate(file);
  };

  return {
    preview,
    inputRef,
    isPending,
    handleChange,
    typedT
  };
};