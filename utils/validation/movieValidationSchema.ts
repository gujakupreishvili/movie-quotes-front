import { z } from "zod";

const georgianRegex = /^[\u10D0-\u10FF\s]+$/;
const englishRegex = /^[a-zA-Z\s]+$/;

const baseMovieSchema = z.object({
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
  release_year: z.number().max(new Date().getFullYear(), "არასწორი წელი"),
  genres: z.array(z.number()).min(1, "Genre is required"),
});

export const createMovieSchema = baseMovieSchema.extend({
  poster: z.custom<FileList>((val) => val instanceof FileList)
    .refine((files) => files.length > 0, "Poster is required")
    .refine((files) => files[0]?.type.startsWith("image/"), "Only image format is allowed"),
});

export const updateMovieSchema = baseMovieSchema.extend({
  poster: z.custom<FileList>((val) => val instanceof FileList || val === undefined)
    .refine(
      (files) => !(files instanceof FileList) || files.length === 0 || files[0]?.type.startsWith("image/"),
      "Only image format is allowed"
    )
    .optional(),
});

export type TCreateMovieSchema = z.infer<typeof createMovieSchema>;
export type TUpdateMovieSchema = z.infer<typeof updateMovieSchema>;
export type TSMovieSchema = TCreateMovieSchema | TUpdateMovieSchema;