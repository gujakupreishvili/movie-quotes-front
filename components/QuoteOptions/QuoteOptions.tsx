import { EditIcon, EyeIcon, TrashIcon } from "@/components";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";
import { QuoteOptionsProps } from "./type";
import { useQuoteOptions } from "./useQuoteOptios";
import GetQoute from "../GetQuote/GetQoute";

export default function QuoteOptions({quoteId}: QuoteOptionsProps) {
  const { setCheck, handlePopUp, isPopUp, check } = useQuoteOptions();
  return (
    <>
    <div className="flex flex-col bg-gray800  w-50  z-10  pl-8 py-6 rounded-lg gap-5">
      <div
        className="flex items-center gap-4"
        onClick={() => {
          setCheck("view"), handlePopUp();
        }}
      >
        <EyeIcon />
        <p className="text-white font-family-helvetica-geo font-normal">
          view quote
        </p>
      </div>
      <div
        className="flex items-center gap-4"
        onClick={() => {
          setCheck("edit"), handlePopUp();
        }}
      >
        <EditIcon />
        <p className="text-white font-family-helvetica-geo font-normal">Edit</p>
      </div>
      <div
        className="flex items-center gap-4"
        onClick={() => setCheck("Delete")}
      >
        <TrashIcon />
        <p className=" text-white font-family-helvetica-geo font-normal">
          Delete
        </p>
      </div>
    </div>
    {isPopUp && check === "view" && (
        <InnerPagePopUpLayout name="View quote" onClose={handlePopUp}>
          <GetQoute id={quoteId} />
        </InnerPagePopUpLayout>
      )}

      {isPopUp && check === "edit" && (
        <InnerPagePopUpLayout name="View quote" onClose={handlePopUp}>
         <h1>edit</h1>
        </InnerPagePopUpLayout>
      )}
    </>
  );
}
