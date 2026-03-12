import { useRemoveQuote } from "@/hook/NewsFeedhook/useRemoveQuote";
import { TrashIcon } from "@/components";
import { RemoveQuoteIconProps } from "./type";


export default function RemoveQuoteIcon({id ,text}: RemoveQuoteIconProps) {
  const { removeQuote } = useRemoveQuote(id);

  return (
    <div className="flex items-center gap-4 cursor-pointer" onClick={() => removeQuote()}>
    <TrashIcon />
    <p className=" text-white font-family-helvetica-geo font-normal">
      {text}
    </p>
  </div>
  )
}
