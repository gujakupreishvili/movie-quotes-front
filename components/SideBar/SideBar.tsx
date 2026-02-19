import Link from "next/link";
import { HouseIcon, MoviesIcon } from "@/components";
import { useTranslation } from "next-i18next";
import { sideBarTranslateType } from "@/types/SideBarTranslateType/SideBarTranslateType";

export default function SideBar() {
  const { t } = useTranslation("sidebar");
  const typedT = t as (key: keyof sideBarTranslateType) => string;
  return (
    <div className=" w-[30%]  h-screen px-11 hidden lg:flex flex-col gap-12  ">
      <Link href="/" className="flex gap-5 items-center">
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
      <Link href="" className="flex items-center gap-5">
        <HouseIcon />
        <h2 className="text-white font-family-helvetica font-medium text-xl">
          {typedT("newsFeed")}
        </h2>
      </Link>

      <Link href="" className="flex items-center gap-5">
        <MoviesIcon />
        <h2 className="text-white font-family-helvetica font-medium text-xl">
          {typedT("listMovies")}
        </h2>
      </Link>
    </div>
  );
}
