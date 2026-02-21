import { PhotoIcon } from "@/components";
import { useRef, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import { useUploadImg } from "./useUploadImg";

interface UploadImgProps {
  register?: UseFormRegisterReturn;
}

export default function UploadImg({ register }: UploadImgProps) {
  const {preview, handleChange, handleRemove, inputRef } = useUploadImg(register)

  return (
    <div className={`flex items-center justify-between border border-gray600 pl-4 pr-2 ${preview && "h-22"} h-17.5`}>
      <div className="flex items-center gap-3 w-[50%]">
        {preview ? (
          <img src={preview} alt="preview" className="h-20 w-full  rounded object-fill" />
        ) : (
          <>
          <PhotoIcon />
          <p className="text-white">Upload image</p>
          </>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="bg-[#9747FF66] px-3 py-1 text-white"
        >
          Choose file
        </button>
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