import { Button, SuccessIcon } from "@/components";
import { resetPasswordTranslateType } from "@/types/ResetPasswordTranslateType/ResetPasswordTranslateType";
import Link from "next/link";
type successMessageProps = {
  typedT: (key: keyof resetPasswordTranslateType) => string;
};

export default function SuccessMessage({ typedT }: successMessageProps) {
  return (
    <div className="flex flex-col justify-center items-center gap-6 w-full">
      <SuccessIcon />
      <h1 className="text-3xl font-family-helvetica font-medium text-white">
        {typedT("success")}
      </h1>
      <p className="text-base font-family-helvetica text-white font-normal text-center">
        {typedT("passwordChange")}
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
