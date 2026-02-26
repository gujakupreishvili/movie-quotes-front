import { Button, PlusIcon, SearchIcon, UserMovie } from "@/components";
import { getTranslations } from "@/helper/getTranslations";
import InnerPageLayout from "@/layout/innerPageLayout/InnerPageLayout";

export const getStaticProps = getTranslations(["header", "sidebar"]);
export default function Movies() {
  return (
    <InnerPageLayout>
      <div className="flex flex-col w-full max-w-225 px-5">
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col">
            <h3 className="text-white font-family-helvetica text-2xl font-medium">
              My list of movies{" "}
            </h3>
            <p className="text-base font-family-helvetica font-normal text-white">
              total(25)
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-3">
              <SearchIcon className="h-5 w-5" />
              <input
                type="text"
                placeholder="Search"
                className="w-15.75 focus:w-60 placeholder:text-gray300 outline-none transition-all duration-300 focus:border-b focus:border-gray600 text-white"
              />
            </div>
            <Button
              type="button"
              icon={PlusIcon}
              text="Add movie"
              className="flex items-center gap-2 bg-red h-10 rounded-sm px-4 text-white font-family-helvetica font-normal"
            />
          </div>
        </div>
        <UserMovie />
      </div>
    </InnerPageLayout>
  );
}
