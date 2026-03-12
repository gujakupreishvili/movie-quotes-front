import { SearchIcon } from "@/components";
import { useSearchMoviesQuote } from "./useSearchMoviesQuotes";

export default function SearchMoviesQuotes() {
  const {  typedT, handleSearchChange, searchValue } = useSearchMoviesQuote();
  return (
    <div className="hidden lg:flex gap-3 items-center">
      <SearchIcon className="w-5 h-5" />
      <input
        type="text"
        value={searchValue}
        onChange={(e) => handleSearchChange(e.target.value)}
        placeholder={typedT("searchQoutePlaceholder")}
        className="placeholder:text-gray-500 w-32.5 xl:focus:w-137.75 lg:focus:w-101.5 transition-all duration-300 outline-none text-white focus:border-b py-3 focus:border-gray600"
      />
    </div>
  );
}
