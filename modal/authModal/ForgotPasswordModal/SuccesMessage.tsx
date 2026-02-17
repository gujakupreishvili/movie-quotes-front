import { Button, SendIcon } from "@/components";
import Link from "next/link";

export default function SuccesMessage() {
  return (
    <div className="flex flex-col justify-center items-center gap-6">
      <SendIcon />
      <h1 className="text-3xl font-family-helvetica font-medium text-white">
        Check your email
      </h1>
      <p className="text-base font-family-helvetica text-white font-normal text-center">
        We have sent a password recover instructions to your email
      </p>
      <Button
        onClick={() => window.open("https://mail.google.com", "_blank")}
        type="button"
        text="Go to my email"
        className="text-white bg-red font-family-helvetica font-normal w-full rounded-xs h-10"
      />
      <Link href="/" className="text-gray600 font-family-helvetica font-normal">
        Skip, I’ll confirm later
      </Link>
    </div>
  );
}
