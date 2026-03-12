import { ArrowLeftIcon, Button, Input, SearchIcon, SearchInput } from "@/components";
import { useSearch } from "./useSearch";
import { headerTranslateType } from "@/types/HeaderTranslateType/headerTranstaletType";

export default function Search({ typedT }: { typedT: (key: keyof headerTranslateType) => string }) {
  const { handlSearch, searchIsOpen, handleSearchChange, searchValue } = useSearch();
  return (
    <>
      <div onClick={handlSearch} className="lg:hidden">
        <SearchIcon className="h-6 w-6" />
      </div>
      {searchIsOpen && (
        <div className="fixed inset-0 w-full h-[70vh] bg-[#12101A] z-40 ">
          <div className="flex  items-center border-b border-gray600 py-5">
            <Button
              onClick={handlSearch}
              type="button"
              icon={ArrowLeftIcon}
              className="px-4"
            />
            <SearchInput
              onChange={(e) => handleSearchChange(e.target.value)}
              type="text"
              value={searchValue}
              placeholder={typedT("search")}
              className="text-white placeholder:text-white font-family-helvetica-geo font-medium w-full outline-0"
            />
          </div>
          <div className="flex flex-col gap-8 px-12 py-8">
            <p className="text-gray600 font-family-helvetica-geo font-medium">
              {typedT("Enter")} <span className="text-white">@</span> {typedT("toSearchMOvie")}
            </p>
            <p className="text-gray600 font-family-helvetica-geo font-medium">
            {typedT("Enter")} <span className="text-white">#</span> {typedT("toSearchQuote")}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
