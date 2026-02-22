import { useRef, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import { uploadImgProps } from "./uploadImgType";

export const useUploadImg = ({ register }: uploadImgProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
    register?.onChange(e);
  };

  const handleRemove = () => {
    setPreview(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };
  return {
    inputRef,
    handleChange,
    handleRemove,
    preview,
  };
};
