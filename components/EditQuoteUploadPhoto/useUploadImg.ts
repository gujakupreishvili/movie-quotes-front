import { useRef, useState } from "react";
import { uploadImgProps } from "../UploadImg/uploadImgType";

export const useUploadImg = ({register, currentImage}: uploadImgProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview,setPreview]= useState<string | null>(currentImage ?? null)

  const handleFile =(file: File) => {
    setPreview(URL.createObjectURL(file))
    if(inputRef.current){
      const dataTransfer =new DataTransfer();
      dataTransfer.items.add(file);
      inputRef.current.files = dataTransfer.files;

      register?.onChange({
        target: inputRef.current,
      } as React.ChangeEvent<HTMLInputElement>);
    }
  }
 
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };


  return {
    inputRef,
    handleFile,
    handleChange,
    preview
  }
}