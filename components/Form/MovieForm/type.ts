import { MovieBothLocales } from "@/components/MoviesInnerInfo/type";


export type MoviesProps = {
  onClose: () => void;
  defaultValues?: MovieBothLocales;
}