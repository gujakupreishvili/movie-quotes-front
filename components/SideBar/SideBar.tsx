import Link from "next/link";
import { HouseIcon, MoviesIcon } from "@/components";
import { useSideBar } from "./useSideBar";
import { ROUTES } from "@/config/routesConfig";


export default function SideBar() {
  const {typedT, isNewsFeed, isMoviesPage} = useSideBar()


  return (
    <div className=" w-[30%]  h-screen px-11 hidden lg:flex flex-col gap-12  ">
      <Link href={ROUTES.PROFILE} className="flex gap-5 items-center">
        <div className="h-10 w-10 rounded-3xl bg-white">img</div>
        <div className="flex flex-col">
          <p className="text-xl font-family-helvetica font-normal text-white">
            kaci vinme
          </p>
          <p className="text-gray500 font-family-helvetica font-normal text-sm">
            {typedT("editProfile")}
          </p>
        </div>
      </Link>
      <Link href={ROUTES.NEWSFEED} className="flex items-center gap-5">
      <HouseIcon className={`w-6 h-6 ${isNewsFeed ? "text-red" : "text-white"}`}/>
        <h2 className="text-white font-family-helvetica font-medium text-xl">
          {typedT("newsFeed")}
        </h2>
      </Link>

      <Link href={ROUTES.MOVIES} className="flex items-center gap-5">
        <MoviesIcon className={`w-6 h-6 ${isMoviesPage ? "text-red" : "text-white"}`} />
        <h2 className="text-white font-family-helvetica font-medium text-xl">
          {typedT("listMovies")}
        </h2>
      </Link>
    </div>
  );
}
