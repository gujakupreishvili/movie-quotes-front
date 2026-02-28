import { AvatarUploadDesktopProps } from "./type";
import { useAvatarUploadDesktop } from "./useAvatarUpload";


export default function AvatarUploadDesktop({
  currentAvatar,
  preview,
  onFileChange,
  register,
}: AvatarUploadDesktopProps) {
  const { rest, handleFileChange, registerRef, openFilePicker } =
    useAvatarUploadDesktop({ onFileChange, register });

  return (
    <div className="flex flex-col items-center mt-10">
      <img
        src={preview || currentAvatar || undefined}
        alt="avatar img"
        className="w-47 h-47 rounded-[5.938rem] -mt-20"
      />
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        ref={registerRef}
        {...rest}
      />
      <p
        onClick={openFilePicker}
        className="text-white font-family-helvetica font-normal text-xl mb-0 cursor-pointer"
      >
        Upload new photo
      </p>
    </div>
  );
}