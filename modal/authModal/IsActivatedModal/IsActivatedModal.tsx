import { Button, SuccessIcon } from "@/components";
import { signUpTranslateType } from "@/types/signUpTranslateType/signUpTranslateType";
import Link from "next/link";
import { useTranslation } from "next-i18next";

export default function IsActivatedModal() {
  const { t } = useTranslation("auth");
  const typedT = (key: keyof signUpTranslateType) => t(`SignUp.${key}`);
  return (
    <div className="flex flex-col justify-center items-center gap-6">
      <SuccessIcon />
      <h1 className="text-white font-family-helvetica font-medium text-4xl">
        {typedT("thankyou")}
      </h1>
      <p className="text-white font-family-helvetica font-normal text-lg">
        {typedT("accountActivated")}
      </p>
      <Link href="?modal=login" className="w-full">
        <Button
          type="button"
          text={typedT("login")}
          className="text-white bg-red font-family-helvetica font-normal w-full rounded-xs h-10"
        />
      </Link>
    </div>
  );
}
