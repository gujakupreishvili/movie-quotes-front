import { z } from "zod";
const georgianRegex = /^[\u10D0-\u10FF\s]+$/;
const englishRegex = /^[a-zA-Z\s]+$/;

export const quoteValidationSchema = z.object({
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
  quote_image: z
    .custom<FileList>(
      (val) => val instanceof FileList || typeof window === "undefined"
    )
    .refine((files) => files.length > 0, "Quote image is required")
    .refine(
      (files) => files[0]?.type.startsWith("image/"),
      "Only image format is allowed"
    ),
  movie_id: z.number().min(1, "Movie ID is required"),  
});
