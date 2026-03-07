import { TSUpdateUserSchema } from "@/types/UserType.ts/type";
import { UseFormRegister } from "react-hook-form";

export type AvatarUploadDesktopProps = {
  currentAvatar: string;
  preview: string;
  onFileChange: (file: File) => void;
  register: UseFormRegister<TSUpdateUserSchema>;
  googleLogin: boolean;
};

export type UseAvatarUploadDesktopProps = Pick<AvatarUploadDesktopProps, "onFileChange" | "register">;