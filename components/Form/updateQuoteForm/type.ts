import { updateQuoteValidationSchema } from "@/utils/validation/quoteValidationSchema";
import z from "zod";

export type TSUpdateQuoteSchema = z.infer<typeof updateQuoteValidationSchema >;