import { SearchIcon } from "@/components";

export default function SearchMoviesQuotes({ setSearch }: { setSearch: (value: string) => void }) {
  return (
    <div className="hidden lg:flex gap-3 items-center">
      <SearchIcon className="w-5 h-5" />
      <input
        type="text"
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Enter @ to search movies, Enter # to search quotes"
        className="placeholder:text-gray-500 w-32.5 xl:focus:w-138.75 lg:focus:w-102.5 transition-all duration-300 outline-none text-white focus:border-b py-3 focus:border-gray600"
      />
    </div>
  );
}
