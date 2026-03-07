import { AvatarProps } from "./type";
import { useAvatarUpload } from "./useAvatarUpload";

export default function AvatarUpload({ currentAvatar }: AvatarProps) {
  const { preview, inputRef, isPending, handleChange } =
    useAvatarUpload(currentAvatar);

  return (
    <div className="flex flex-col items-center">
      <img
        src={preview}
        alt="profile img"
        referrerPolicy="no-referrer"
        className={`w-47 h-47 rounded-[97px] cursor-pointer ${
          isPending ? "opacity-50" : ""
        }`}
        onClick={() => inputRef.current?.click()}
      />
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
      <p
        onClick={() => inputRef.current?.click()}
        className="text-white text-xl font-family-helvetica font-medium pt-2 pb-15 cursor-pointer"
      >
        {isPending ? "Uploading..." : "Upload new photo"}
      </p>
    </div>
  );
}
