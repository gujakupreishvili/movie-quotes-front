import { PhotoIcon } from "@/components";
import { UploadQuoteImgProps } from "./type";
import { useUploadImg } from "./useUploadImg";

export default function EdutQuoteUploadPhoto({
  register,
  currentImage,
  typedT,
}: UploadQuoteImgProps) {
  const { preview, handleChange, inputRef } = useUploadImg({
    register,
    currentImage,
  });
  return (
    <div className="relative">
      <img
        src={preview ?? currentImage ?? ""}
        alt=""
        className="w-full h-70 rounded-sm object-cover"
      />
      <div
        onClick={() => inputRef.current?.click()}
        className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2  p-4 rounded bg-gray900/85 flex flex-col justify-center items-center"
      >
        <PhotoIcon />
        <p className="text-white">{typedT && typedT("changePhoto")}</p>
      </div>
      <input
        {...register}
        ref={(e) => {
          register?.ref(e);
          inputRef.current = e;
        }}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
