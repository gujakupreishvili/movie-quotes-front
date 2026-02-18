import { Button } from "../Button";
import { ChangeLanguage } from "@/components";

export default function Header() {
  return (
    <header className="fixed flex it justify-between w-full px-4 lg:px-17.5 pt-6">
      <h1 className="text-cream font-family-helvetica text-lg">MOVIE QUOTES</h1>
      <div className="flex gap-2 items-start">
        <ChangeLanguage />
        <div className="flex flex-row-reverse lg:flex-row gap-2">
          <Button
            className="bg-red  rounded-lg w-20 lg:w-27 font-family-helvetica font-normal  text-white"
            text="Sign up"
            type="button"
          />
          <Button
            className="border border-white rounded-lg text-white w-18 lg:w-24 h-10 font-family-helvetica font-normal cursor-pointer "
            text="Log in "
            type="button"
          />
        </div>
      </div>
    </header>
  );
}
