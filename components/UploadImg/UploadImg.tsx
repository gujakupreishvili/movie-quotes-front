import { Button, PhotoIcon } from "@/components";
import { useUploadImg } from "./useUploadImg";
import { uploadImgProps } from "./uploadImgType";

export default function UploadImg({
  register,
  typedT,
  hasError,
}: uploadImgProps) {
  const { preview, handleChange, inputRef } = useUploadImg({ register });

  return (
    <div
      className={`flex items-center justify-between border ${
        hasError ? "border-red300" : "border-gray600"
      }  pl-4 pr-2 ${preview && "h-22"} h-17.5`}
    >
      <div className="flex items-center gap-3 w-[50%]">
        {preview ? (
          <img
            src={preview}
            alt="preview"
            className="h-20 w-full  rounded object-fill"
          />
        ) : (
          <>
            <PhotoIcon />
            <p className="text-white">{typedT?.("uploadImg")}</p>
          </>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          text={typedT?.("chooseFile")}
          onClick={() => inputRef.current?.click()}
          className="bg-[#9747FF66] px-3 py-1 text-white"
        />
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
