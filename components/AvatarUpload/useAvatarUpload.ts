import { useRef, useState } from "react";
import { updateUserInfo } from "@/services/updateUserInfo";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { GETUSERINFO_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { useRouter } from "next/router";

export const useAvatarUpload = (currentAvatar: string) => {
  const [preview, setPreview] = useState<string>(currentAvatar);
  const inputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append("avatar", file);
      return updateUserInfo(router.locale ?? "en", formData as any);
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
  };
};