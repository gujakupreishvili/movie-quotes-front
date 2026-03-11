import { z } from "zod";
const georgianRegex = /^[\u10D0-\u10FF\s]+$/;
const englishRegex = /^[a-zA-Z\s]+$/;

const baseQuoteSchema = z.object({
  quote: z.object({
    en: z
      .string()
      .min(1, "Quote (EN) is required")
      .regex(englishRegex, "Only English letters allowed"),
    ka: z
      .string()
      .min(1, "ციტატა (KA) სავალდებულოა")
      .regex(georgianRegex, "მხოლოდ ქართული ასოები"),
  }),
  movie_id: z.number().min(1, "Movie ID is required"),
});

export const quoteValidationSchema = baseQuoteSchema.extend({
  quote_image: z
    .custom<FileList>(
      (val) => val instanceof FileList || typeof window === "undefined"
    )
    .refine((files) => files.length > 0, "Quote image is required")
    .refine(
      (files) => files[0]?.type.startsWith("image/"),
      "Only image format is allowed"
    ),
});

export const updateQuoteValidationSchema = baseQuoteSchema.extend({
  quote_image: z
    .custom<FileList | undefined>(
      (val) =>
        val === undefined ||
        val instanceof FileList ||
        typeof window === "undefined"
    )
    .refine(
      (files) => !(files instanceof FileList) || files.length === 0 || files[0]?.type.startsWith("image/"),
      "Only image format is allowed"
    )
    .optional(),
});
