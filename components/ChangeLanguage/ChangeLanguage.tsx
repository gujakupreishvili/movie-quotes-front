import ArrowDown from "../Icons/ArrowDown";
import { useChangeLangueage } from "./useChangeLanguage";

export default function ChangeLanguage({isHomePage}: {isHomePage: boolean}) {
  const { checkLanguage, changeLang, chooseLanguage, currentLocale,  } =
    useChangeLangueage();
  return (
    <div onClick={checkLanguage} className={`flex items-center relative ${isHomePage ? " gap-2 lg:gap-5" : "gap-5"} `}>
      <h3 className="text-white">{currentLocale === "en" ? "Eng" : "Ka"}</h3>
      <ArrowDown
        className={`${changeLang && "rotate-180 "} w-3 h-2  duration-150`}
      />
      {changeLang && (
        <div className="absolute bg-darkPurple top-7 w-full p-1 gap-1 flex flex-col  ">
          <h3 className="text-white cursor-pointer hover:text-gray-300 duration-150 transition" onClick={() => chooseLanguage("en")}>
            Eng
          </h3>
          <h3 className="text-white cursor-pointer hover:text-gray-300 duration-150" onClick={() => chooseLanguage("ka")}>
            Ka
          </h3>
        </div>
      )}
    </div>
  );
}
