import { WriteQuoteTranslations } from "@/types/WriteQuoteTranslateType/type";
import {  UseFormRegisterReturn } from "react-hook-form"

export type ChooseMovieProps = {
  register: UseFormRegisterReturn
  typedT?: (key: keyof WriteQuoteTranslations) => string;
}