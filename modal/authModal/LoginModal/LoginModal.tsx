import { GoogleButton } from "@/components";
import LoginForm from "@/components/Form/LoginForm/LoginForm";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { loginTransalteType } from "@/types/loginTranslateType/loginTranslateType";

export default function LoginModal() {
  const { t } = useTranslation("auth");
  const typedT = t as (key: keyof loginTransalteType) => string;
  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="text-white font-family-helvetica font-medium text-4xl text-center ">
        {typedT("Login")}
      </h1>
      <p className="text-gray600 font-family-helvetica font-normal text-base mt-2 text-center">
        {typedT("welcomeBack")}
      </p>
      <LoginForm />
      <GoogleButton text={typedT("signInWithGoogle")} />
      <p className="text-gray600 font-normal font-family-helvetica text-base mt-6 ">
        {typedT("alreadyHaveAnAccount")}
        <Link
          href={"?modal=signup"}
          className="text-blue underline cursor-pointer"
        >
          {typedT("signUp")}
        </Link>
      </p>
    </div>
  );
}
