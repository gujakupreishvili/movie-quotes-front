import { Bell, Button, ChangeLanguage, Hamburger, Search } from "@/components";
import { useHeader } from "./useHeader";
import Link from "next/link";
import { ROUTES } from "@/config/routesConfig";

export default function Header() {
  const {
    typedT,
    isAuth,
    isHomePage,
    unreadCount,
    logOut,
    isNewsFeed,
    router

  } = useHeader();
  return (
    <header
      className={`fixed flex it justify-between w-full px-4 lg:px-17.5 items-center z-30  ${
        !isHomePage ? "bg-darkPurple py-8 lg:py-4" : "pt-6"
      }`}
    >
      {isHomePage ? (
        <h1 className="text-cream font-family-helvetica text-base font-semibold">
          MOVIE QUOTES
        </h1>
      ) : (
        <>
          <Hamburger />
          <Link  href={isAuth ? ROUTES.NEWSFEED : ROUTES.HOME} className="text-cream font-family-helvetica text-lg hidden lg:flex">
            MOVIE QUOTES
          </Link>
        </>
      )}
      <div className={`flex ${isHomePage ? "gap-4 lg:gap-9" : "gap-9" } items-center`} >
        {isNewsFeed && <Search typedT={typedT} />}
        {isAuth && <Bell unreadCount={unreadCount} />}
        <ChangeLanguage isHomePage = {isHomePage} />
        {isHomePage && (
          <div className="flex flex-row-reverse lg:flex-row gap-2">
            {!isAuth ? (
              <>
                <Button
                  onClick={() => router.push("?modal=signup")}
                  className="bg-red  rounded-sm  font-family-helvetica font-normal px-2 lg:px-4 hover:bg-red-400 cursor-pointer duration-200  text-white"
                  text={typedT("signUp")}
                  type="button"
                />
                <Button
                   onClick={() => router.push("?modal=login")}
                  className="border border-white rounded-sm text-white w-18 lg:w-24 h-10 font-family-helvetica font-normal cursor-pointer hover:text-slate hover:bg-white duration-400 transform-translate "
                  text={typedT("logIn")}
                  type="button"
                />
              </>
            ) : (
              <Button
                className="border border-white rounded-sm text-white w-18 lg:w-24 h-10 font-family-helvetica font-normal cursor-pointer "
                text={typedT("logOut")}
                type="button"
              />
            )}
          </div>
        )}
        {!isHomePage && (
          <Button
            onClick={logOut}
            className="border border-white rounded-sm text-white w-18 lg:w-24 h-10 font-family-helvetica font-normal cursor-pointer  hidden lg:flex items-center justify-center "
            text={typedT("logOut")}
            type="button"
          />
        )}
      </div>
    </header>
  );
}
