import { GoogleButton } from "@/components";
import LoginForm from "@/components/Form/LoginForm/LoginForm";
import Link from "next/link";
import { useTranslation } from "next-i18next";


export default function LoginModal() {
  const { t } = useTranslation("auth");
  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="text-white font-family-helvetica font-medium text-4xl ">
        {t('Login')}
      </h1>
      <p className="text-gray600 font-family-helvetica font-normal text-base mt-2">
        Welcome back! Please enter your details.
      </p>
      <LoginForm />
      <GoogleButton text="Sign in with Google" />
      <p className="text-gray600 font-normal font-family-helvetica text-base mt-6 ">
        Already have an account?
        <Link
          href={"?modal=signup"}
          className="text-blue underline cursor-pointer"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
