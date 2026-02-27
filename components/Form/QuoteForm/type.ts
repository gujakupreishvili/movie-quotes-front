import { quoteValidationSchema } from "@/utils/validation/quoteValidationSchema";
import z from "zod";

export type TSQuoteSchema = z.infer<typeof quoteValidationSchema>;

export type Close = {
  onClose: () => void;
}