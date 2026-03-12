import { Quote } from "@/components/MoviesInnerInfo/type";
import { MovieInnerTranslate } from "@/types/ MovieInnerTranslateType/type";

export type MoviesQuoteProps = {
  data: Quote[] | undefined;
  typedT: (key: keyof MovieInnerTranslate) => string;
};
