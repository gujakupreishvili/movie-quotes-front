import { Button, SendIcon } from "@/components";
import { forgotPasswordTranslateType } from "@/types/ForgotPasswordTranslateType/ForgotPasswordTranslateType";
import Link from "next/link";
type successMessageProps = {
  typedT: (key: keyof forgotPasswordTranslateType) => string;
};
export default function SuccesMessage({ typedT }: successMessageProps) {
  return (
    <div className="flex flex-col justify-center items-center gap-6">
      <SendIcon />
      <h1 className="text-3xl font-family-helvetica font-medium text-white">
        {typedT("checkYourEmail")}
      </h1>
      <p className="text-base font-family-helvetica text-white font-normal text-center">
        {typedT("sendMessage")}
      </p>
      <Button
        onClick={() => window.open("https://mail.google.com", "_blank")}
        type="button"
        text={typedT("goToEmail")}
        className="text-white bg-red font-family-helvetica font-normal w-full rounded-xs h-10"
      />
      <Link href="/" className="text-gray600 font-family-helvetica font-normal">
        {typedT("skip")}
      </Link>
    </div>
  );
}
