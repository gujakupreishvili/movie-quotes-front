import { z } from "zod";
import { TFunction } from "i18next";
const georgianRegex = /^[\u10D0-\u10FF\s]+$/;
const englishRegex = /^[a-zA-Z\s]+$/;

const baseQuoteSchema = (t: TFunction) =>
  z.object({
    quote: z.object({
      en: z
        .string()
        .min(1, t("quote_en_required"))
        .regex(englishRegex, t("quote_english_only")),
      ka: z
        .string()
        .min(1, t("quote_ka_required"))
        .regex(georgianRegex, t("quote_georgian_only")),
    }),
    movie_id: z.number({ message: t("movie_id_required") }).min(1, t("movie_id_required")),
  });

export const quoteValidationSchema = (t: TFunction) =>
  baseQuoteSchema(t).extend({
    quote_image: z
      .custom<FileList>(
        (val) => val instanceof FileList || typeof window === "undefined"
      )
      .refine((files) => files.length > 0, t("quote_image_required"))
      .refine(
        (files) => files[0]?.type.startsWith("image/"),
        t("quote_image_only")
      ),
  });

export const updateQuoteValidationSchema = (t: TFunction) =>
  baseQuoteSchema(t).extend({
    quote_image: z
      .custom<FileList | undefined>(
        (val) =>
          val === undefined ||
          val instanceof FileList ||
          typeof window === "undefined"
      )
      .refine(
        (files) =>
          !(files instanceof FileList) ||
          files.length === 0 ||
          files[0]?.type.startsWith("image/"),
        t("quote_image_only")
      )
      .optional(),
  });
