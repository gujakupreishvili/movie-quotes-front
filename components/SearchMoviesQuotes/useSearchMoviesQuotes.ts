import { WriteQuoteTranslations } from "@/types/WriteQuoteTranslateType/type";
import { useTranslation } from "next-i18next";
import { useSearch } from "@/components/Search/useSearch";

export const useSearchMoviesQuote = () => {
  const { t } = useTranslation("createQuote");
  const typedT = t as (key: keyof WriteQuoteTranslations) => string;
  const {handleSearchChange, searchValue } = useSearch()


  return {
    typedT,
    handleSearchChange,
    searchValue
  }
}