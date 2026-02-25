import { moviesTranslateType } from "@/types/MoviesTranslateType/moviesTranslateType";
import { WriteQuoteTranslations } from "@/types/WriteQuoteTranslateType/type";
import { UseFormRegisterReturn } from "react-hook-form";

// export type AllTranslationKeys = keyof moviesTranslateType | keyof WriteQuoteTranslations;
export type uploadImgProps = {
  register?: UseFormRegisterReturn;
  typedT?: (key: "uploadImg" | "chooseFile") => string;
  hasError?: boolean;
};
