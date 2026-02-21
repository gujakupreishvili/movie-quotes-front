import { PhotoIcon } from "@/components";
import { useRef } from "react";

export default function UploadImg() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center justify-between border border-gray600 pl-4 pr-2  h-17.5">
      <div className="flex items-center gap-3">
      <PhotoIcon />
      <p className="text-white">Upload image</p>
      </div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="bg-[#9747FF66] px-3 py-1 text-white"
      >
        Choose file
      </button>
      <input ref={inputRef} type="file" className="hidden" />
    </div>
  );
}