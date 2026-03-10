import { SearchIcon } from "@/components";
import { WriteQuoteTranslations } from "@/types/WriteQuoteTranslateType/type";
import { useTranslation } from "next-i18next";

export default function SearchMoviesQuotes({ setSearch }: { setSearch: (value: string) => void }) {
  const { t } = useTranslation("createQuote");
  const typedT = t as (key: keyof WriteQuoteTranslations) => string;
  return (
    <div className="hidden lg:flex gap-3 items-center">
      <SearchIcon className="w-5 h-5" />
      <input
        type="text"
        onChange={(e) => setSearch(e.target.value)}
        placeholder={typedT('searchQoutePlaceholder')}
        className="placeholder:text-gray-500 w-32.5 xl:focus:w-137.75 lg:focus:w-101.5 transition-all duration-300 outline-none text-white focus:border-b py-3 focus:border-gray600"
      />
    </div>
  );
}
