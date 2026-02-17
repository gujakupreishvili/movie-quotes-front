import { Button, SuccessIcon } from "@/components";
import Link from "next/link";

export default function SuccessMessage() {
  return (
    <div className="flex flex-col justify-center items-center gap-6 w-full">
      <SuccessIcon />
      <h1 className="text-3xl font-family-helvetica font-medium text-white">
        Success!
      </h1>
      <p className="text-base font-family-helvetica text-white font-normal text-center">
        Your Password changed successfully
      </p>
      <Link href="?modal=login" className="w-full">
        <Button
          type="button"
          text="Log in"
          className="text-white bg-red font-family-helvetica font-normal w-full rounded-xs h-10"
        />
      </Link>
    </div>
  );
}
