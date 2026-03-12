import { z } from "zod";
import { TFunction } from 'i18next'

const georgianRegex = /^[\u10D0-\u10FF\s]+$/;
const englishRegex = /^[a-zA-Z\s]+$/;

const baseMovieSchema = (t: TFunction) => z.object({
  title: z.object({
    en: z.string().min(1, t('title_en_required')).regex(englishRegex, t('english_only')),
    ka: z.string().min(1, t('title_ka_required')).regex(georgianRegex, t('georgian_only')),
  }),
  description: z.object({
    en: z.string().min(1, t('description_en_required')).regex(englishRegex, t('english_only')),
    ka: z.string().min(1, t('description_ka_required')).regex(georgianRegex, t('georgian_only')),
  }),
  director: z.object({
    en: z.string().min(1, t('director_en_required')).regex(englishRegex, t('english_only')),
    ka: z.string().min(1, t('director_ka_required')).regex(georgianRegex, t('georgian_only')),
  }),
  release_year: z.coerce.number({
    error: t('invalid_year')
  }).max(new Date().getFullYear(), t('invalid_year')),
  genres: z
  .preprocess(
    (val) => (val === undefined ? [] : val),
    z.array(z.coerce.number()).min(1, t("genre_required"))
  ),
});

export const createMovieSchema = (t: TFunction) => baseMovieSchema(t).extend({
  poster: z.custom<FileList>((val) => val instanceof FileList)
    .refine((files) => files.length > 0, t('poster_required'))
    .refine((files) => files[0]?.type.startsWith("image/"), t('image_only')),
});

export const updateMovieSchema = (t: TFunction) => baseMovieSchema(t).extend({
  poster: z.custom<FileList>((val) => val instanceof FileList || val === undefined)
    .refine(
      (files) => !(files instanceof FileList) || files.length === 0 || files[0]?.type.startsWith("image/"),
      t('image_only')
    )
    .optional(),
});
export type TCreateMovieSchema = z.infer<ReturnType<typeof createMovieSchema>>;
export type TUpdateMovieSchema = z.infer<ReturnType<typeof updateMovieSchema>>;
export type TSMovieSchema = TCreateMovieSchema | TUpdateMovieSchema;