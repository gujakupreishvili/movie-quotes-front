import { moviesTranslateType } from "@/types/MoviesTranslateType/moviesTranslateType";
import { UseFormRegisterReturn } from "react-hook-form";

export type uploadImgProps = {
  register?: UseFormRegisterReturn;
  typedT?: (key: keyof moviesTranslateType) => string ;
  hasError?: boolean;
};
