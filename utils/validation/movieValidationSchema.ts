import { z } from "zod";
const georgianRegex = /^[\u10D0-\u10FF\s]+$/;
const englishRegex = /^[a-zA-Z\s]+$/;
export const movieValidationSchema = z.object({
  title: z.object({
    en: z.string().min(1, "Title (EN) is required").regex(englishRegex, "Only English letters allowed"),
    ka: z.string().min(1, "სათაური (KA) სავალდებულოა").regex(georgianRegex, "მხოლოდ ქართული ასოები"),
  }),
  description: z.object({
    en: z.string().min(1, "Description (EN) is required").regex(englishRegex, "Only English letters allowed"),
    ka: z.string().min(1, "აღწერა (KA) სავალდებულოა").regex(georgianRegex, "მხოლოდ ქართული ასოები"),
  }),
  director: z.object({
    en: z.string().min(1, "Director (EN) is required").regex(englishRegex, "Only English letters allowed"),
    ka: z.string().min(1, "რეჟისორი (KA) სავალდებულოა").regex(georgianRegex, "მხოლოდ ქართული ასოები"),
  }),
  release_year: z
    .number()
    .max(new Date().getFullYear(), "არასწორი წელი"),
    genres: z.array(z.number()),

  poster: z
    .custom<FileList>(
      (val) => val instanceof FileList || typeof window === "undefined"
    )
    .refine((files) => files.length > 0, "Poster is required")
    .refine(
      (files) => files[0]?.type.startsWith("image/"),
      "Only image format is allowed"
    ),
});

export type TMovieSchema = z.infer<typeof movieValidationSchema>;
