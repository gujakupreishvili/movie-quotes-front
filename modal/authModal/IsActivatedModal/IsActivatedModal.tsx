import { Button, SuccessIcon } from "@/components";
import { signUpTranslateType } from "@/types/signUpTranslateType/signUpTranslateType";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { useCheckScreen } from "@/hook/useCheckScreen";

export default function IsActivatedModal() {
  const { t } = useTranslation("auth");
  const typedT = (key: keyof signUpTranslateType) => t(`SignUp.${key}`);
  const { isDesktop } = useCheckScreen();
  return (
    <div
      className="flex flex-col justify-center items-center gap-6 px-10 py-15 lg:px-0 lg:py-0 rounded-sm"
      style={{
        backgroundImage: isDesktop
          ? "none"
          : "linear-gradient(195deg, #2d2b3a 0%, #24222f 40%, #1a1824 75%, #11101a 100%)",
      }}
    >
      <SuccessIcon />
      <h1 className="text-white font-family-helvetica font-medium text-4xl text-center">
        {typedT("thankyou")}
      </h1>
      <p className="text-white font-family-helvetica font-normal text-lg text-center">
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
