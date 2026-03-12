import { MovieInnerTranslate } from "@/types/ MovieInnerTranslateType/type";
import { UseFormRegisterReturn } from "react-hook-form";

export type UploadQuoteImgProps = {
  register?: UseFormRegisterReturn;
  hasError?: boolean;
  currentImage?: string;
  typedT?:(key: keyof MovieInnerTranslate) => string
};

