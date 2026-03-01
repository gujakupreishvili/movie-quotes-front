import { AvatarUploadDesktopProps } from "./type";
import { useAvatarUploadDesktop } from "./useAvatarUpload";

export default function AvatarUploadDesktop({
  currentAvatar,
  preview,
  onFileChange,
  register,
  googleLogin,
}: AvatarUploadDesktopProps) {
  const { rest, handleFileChange, registerRef, openFilePicker, typedT } =
    useAvatarUploadDesktop({ onFileChange, register });

  return (
    <div className="flex flex-col items-center mt-10">
      <img
        src={preview || currentAvatar || undefined}
        alt="avatar img"
        className="w-37 h-37 rounded-[5.938rem] -mt-30"
      />
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        ref={registerRef}
        {...rest}
      />
      {!googleLogin && (
        <p
          onClick={openFilePicker}
          className="text-white font-family-helvetica font-normal text-xl mb-0 cursor-pointer"
        >
         {typedT("uploadNewPhoto")}
        </p>
      )}
    </div>
  );
}
