import { Button, SendIcon } from "@/components";
import { signUpTranslateType } from "@/types/signUpTranslateType/signUpTranslateType";

type successMessageProps = {
  typedT: (key: keyof signUpTranslateType) => string;
};

export default function SuccessMessage({ typedT }: successMessageProps) {
  return (
    <div className="flex flex-col justify-center items-center gap-6 lg:w-full w-[90%] ">
      <SendIcon />
      <h1 className="text-3xl font-family-helvetica font-medium text-white">
        {typedT("thankyou")}
      </h1>
      <p className="text-base font-family-helvetica text-white font-normal text-center">
        {typedT("checkEmail")}
      </p>
      <Button
        onClick={() => window.open("https://mail.google.com", "_blank")}
        type="button"
        text={typedT("goToEmail")}
        className="text-white bg-red font-family-helvetica font-normal w-[80%] lg:w-[70%] rounded-xs h-10"
      />
    </div>
  );
}
