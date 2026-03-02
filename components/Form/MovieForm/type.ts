import { MovieBothLocales } from "@/components/MoviesInnerInfo/type";
import { movieValidationSchema } from "@/utils/validation/movieValidationSchema";
import z from "zod";

export type TSMovieSchema = z.infer<typeof movieValidationSchema>;

export type MoviesProps = {
  onClose: () => void;
  defaultValues?: MovieBothLocales;
}