import { Button, SuccessIcon } from "@/components";
import Link from "next/link";
import React from "react";

export default function IsActivatedModal() {
  return (
    <div className="flex flex-col justify-center items-center gap-6">
      <SuccessIcon />
      <h1 className="text-white font-family-helvetica font-medium text-4xl">
        Thank you!
      </h1>
      <p className="text-white font-family-helvetica font-normal text-lg">Your account has been activated.</p>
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
