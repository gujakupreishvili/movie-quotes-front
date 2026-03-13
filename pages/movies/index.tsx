import { Button, PlusIcon, SearchIcon, UserMovie } from "@/components";
import MovieForm from "@/components/Form/MovieForm/MovieForm";
import { getTranslations } from "@/helper/getTranslations";
import { useGetAllMovies } from "@/hook/Movieshook/useGetAllMovies";
import InnerPageLayout from "@/layout/innerPageLayout/InnerPageLayout";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";

export const getStaticProps = getTranslations(["header", "sidebar", "movies"]);
export default function Movies() {
  const { data, typedT, isPopUp, handlePopUp, setSearch } = useGetAllMovies();
  return (
    <InnerPageLayout>
      <div className="flex flex-col w-full  px-5 lg:pr-18">
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-2">
            <h3 className="text-white font-family-helvetica lg:text-2xl text-lg font-medium">
              {typedT("listOfMovies")}
            </h3>
            <p className="text-base font-family-helvetica font-normal text-white">
              ({typedT("total")} {data?.data?.movies.length})
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-3">
              <SearchIcon className="h-5 w-5" />
              <input
                type="text"
                placeholder={typedT("searchPlaceholder")}
                onChange={(e) => setSearch(e.target.value)}
                className="w-15.75 focus:w-60 placeholder:text-gray300 outline-none transition-all duration-300 focus:border-b focus:border-gray600 text-white"
              />
            </div>
            <Button
              onClick={handlePopUp}
              type="button"
              icon={PlusIcon}
              text={typedT("addMovie")}
              className="flex items-center gap-2 bg-red hover:bg-red-400 duration-200 cursor-pointer h-10 rounded-sm px-4 text-white text-sm lg:text-lg font-family-helvetica font-normal"
            />
          </div>
        </div>
        <UserMovie data={data} />
        {isPopUp && (
          <InnerPagePopUpLayout name="Add movie" onClose={handlePopUp}>
            <MovieForm onClose={handlePopUp} />
          </InnerPagePopUpLayout>
        )}
      </div>
    </InnerPageLayout>
  );
}
