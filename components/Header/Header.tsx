import { Bell, Button, ChangeLanguage, Hamburger, Search } from "@/components";
import { useHeader } from "./useHeader";

export default function Header() {
  const { typedT, isAuth, isHomePage, unreadCount, logOut, isNewsFeed } = useHeader();
  return (
    <header
      className={`fixed flex it justify-between w-full px-4 lg:px-17.5  ${
        !isHomePage ? "bg-darkPurple py-8" : "pt-6"
      }`}
    >
      {isHomePage ? (
        <h1 className="text-cream font-family-helvetica text-lg">
          MOVIE QUOTES
        </h1>
      ) : (
        <>
          <Hamburger />
          <h1 className="text-cream font-family-helvetica text-lg hidden lg:flex">
            MOVIE QUOTES
          </h1>
        </>
      )}
      <div className="flex gap-9 items-center">
        {isNewsFeed && <Search typedT ={ typedT} />}
        { isAuth && <Bell unreadCount={unreadCount} />}
        <ChangeLanguage />
        {isHomePage && (
          <div className="flex flex-row-reverse lg:flex-row gap-2">
            {!isAuth ? (
              <>
                <Button
                  className="bg-red  rounded-sm  font-family-helvetica font-normal px-2 lg:px-4  text-white"
                  text={typedT("signUp")}
                  type="button"
                />
                <Button
                  className="border border-white rounded-sm text-white w-18 lg:w-24 h-10 font-family-helvetica font-normal cursor-pointer "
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
