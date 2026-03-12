import Link from "next/link";
import { HouseIcon, MoviesIcon, UserInfo } from "@/components";
import { useSideBar } from "./useSideBar";
import { ROUTES } from "@/config/routesConfig";

export default function SideBar() {
  const { typedT, isNewsFeed, isMoviesPage } = useSideBar();

  return (
    <div className={`w-[40%] ${isNewsFeed ? "xl:w-[26%] " : "xl:w-[32%] "}  h-screen px-11 hidden lg:flex flex-col gap-12`}>
      <div className="flex flex-col gap-12 fixed">
      <UserInfo typedT={typedT} />
      <Link href={ROUTES.NEWSFEED} className="flex items-center gap-7 ml-3">
        <HouseIcon
          className={`w-6 h-6 ${isNewsFeed ? "text-red" : "text-white "}`}
        />
        <h2 className="text-white font-family-helvetica font-medium text-xl">
          {typedT("newsFeed")}
        </h2>
      </Link>

      <Link href={ROUTES.MOVIES} className="flex items-center gap-7 ml-3">
        <MoviesIcon
          className={`w-6 h-6 ${isMoviesPage ? "text-red" : "text-white"}`}
        />
        <h2 className="text-white font-family-helvetica font-medium text-xl">
          {typedT("listMovies")}
        </h2>
      </Link>
      </div>
    </div>
  );
}
