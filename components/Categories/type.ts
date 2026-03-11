import { MoviesTranslateType } from "@/types/MoviesTranslateType/type";
import { UseFormRegisterReturn } from "react-hook-form";

export type categoriedataProps ={
  id: number,
  name: string,
}
export type  categoriprops ={
  register: UseFormRegisterReturn;
  typedT: (key: keyof MoviesTranslateType) => string;
  hasError?: boolean;
  defaultGenres?: number[];
}
export type UseChooseCategoriesProps = {
  register: UseFormRegisterReturn;
  defaultGenres?: number[];

}