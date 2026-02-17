import { Button, SendIcon, SuccessIcon } from "@/components";
import Link from "next/link";

export default function SuccessMessage() {
  return (
    <div className="flex flex-col justify-center items-center gap-6 w-full">
      <SendIcon />
      <h1 className="text-3xl font-family-helvetica font-medium text-white">
        Thank you!
      </h1>
      <p className="text-base font-family-helvetica text-white font-normal text-center">
        Please check your email and follow the instructions to activate your
        account.
      </p>
      <Button
        onClick={() => window.open("https://mail.google.com", "_blank")}
        type="button"
        text="Go to my email"
        className="text-white bg-red font-family-helvetica font-normal w-full rounded-xs h-10"
      />
    </div>
  );
}
