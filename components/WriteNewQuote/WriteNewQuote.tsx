import { WriteIcon } from "@/components";

export default function WriteNewQuote() {
  return (
    <div className="flex items-center px-4 gap-4 lg:w-full lg:bg-gray800 lg:h-11 rounded-[0.625rem] cursor-pointer">
      <WriteIcon />
      <p className="text-white font-normal font-family-helvetica text-base">Write new quote</p>
    </div>
  );
}
