import { Button } from "../Button";
import { ChangeLanguage } from "@/components";
import { useHeader } from "./useHeader";

export default function Header() {
  const { typedT, isAuth } = useHeader();
  return (
    <header className="fixed flex it justify-between w-full px-4 lg:px-17.5 pt-6">
      <h1 className="text-cream font-family-helvetica text-lg">MOVIE QUOTES</h1>
      <div className="flex gap-9 items-center">
        <ChangeLanguage />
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
      </div>
    </header>
  );
}
