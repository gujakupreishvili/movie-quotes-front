import {
  Button,
  HamburgerIcon,
  HouseIcon,
  MoviesIcon,
  UserInfo,
} from "@/components";
import { useHamburger } from "./useHamburger";
import Link from "next/link";
import { ROUTES } from "@/config/routesConfig";

export default function Hamburger() {
  const {
    checkModal,
    isModalOpen,
    typedT,
    modalRef,
    isMoviesPage,
    isNewsFeed,
  } = useHamburger();
  return (
    <div className="lg:hidden ">
      <Button
        type="button"
        icon={HamburgerIcon}
        iconStyle="w-5.5 h-5.5"
        onClick={checkModal}
      />
      {isModalOpen && (
        <div
          ref={modalRef}
          className="absolute w-[90%] max-w-95.5 bg-slate h-[75vh] top-0 z-50 left-0 px-11 pt-10 flex flex-col gap-12 "
        >
          <UserInfo typedT={typedT} />

          <Link href={ROUTES.NEWSFEED} className="flex items-center gap-7 ml-3">
            <HouseIcon
              className={`w-6 h-6 ${isNewsFeed ? "text-red" : "text-white"}`}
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
      )}
    </div>
  );
}
