import { MovieInnerTranslate } from "@/types/ MovieInnerTranslateType/type";

export type QuoteOptionsProps = {
  quoteId: number;
  onClose: () => void;
  typedT?: (key: keyof MovieInnerTranslate) => string;
}