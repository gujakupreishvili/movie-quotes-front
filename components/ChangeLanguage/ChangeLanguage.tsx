import ArrowDown from "../Icons/ArrowDown";
import { useChangeLangueage } from "./useChangeLanguage";

export default function ChangeLanguage() {
  const { checkLanguage, changeLang, chooseLanguage, currentLocale } =
    useChangeLangueage();
  return (
    <div onClick={checkLanguage} className="flex items-center relative">
      <h3 className="text-white">{currentLocale === "en" ? "Eng" : "Ka"}</h3>
      <ArrowDown
        className={`${changeLang && "rotate-180 "} w-3 h-2  duration-150`}
      />
      {changeLang && (
        <div className="absolute bg-white">
          <h3 onClick={() => chooseLanguage("en")}>Eng</h3>
          <h3 onClick={() => chooseLanguage("ka")}>Ka</h3>
        </div>
      )}
    </div>
  );
}
