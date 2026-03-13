import { MovieInnerTranslate } from "@/types/ MovieInnerTranslateType/type";
import { quoteValidationSchema } from "@/utils/validation/quoteValidationSchema";
import z from "zod";

export type TSQuoteSchema = z.infer<ReturnType<typeof quoteValidationSchema>>;

export type Close = {
  onClose: () => void;
}
export type QuoteFormProps = Close & {
  defaultValues?: {
    id: number;
    quote_en: string;
    quote_ka: string;
    movie_id: number;
    quote_image?: string;
  };
  typedT?: (key: keyof MovieInnerTranslate) => string
};