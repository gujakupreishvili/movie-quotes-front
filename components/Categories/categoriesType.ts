import { moviesTranslateType } from "@/types/MoviesTranslateType/moviesTranslateType";
import { UseFormRegisterReturn } from "react-hook-form";

export type categoriedataProps ={
  id: number,
  name: string,
}
export type  categoriprops ={
  register: UseFormRegisterReturn;
  typedT: (key: keyof moviesTranslateType) => string;
  hasError?: boolean;
}