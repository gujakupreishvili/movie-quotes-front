import {
  EditIcon,
  EyeIcon,
  GetQoute,
  RemoveQuoteIcon,
} from "@/components";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";
import { QuoteOptionsProps } from "./type";
import { useQuoteOptions } from "./useQuoteOptios";
import UpdateQuoteForm from "@/components/Form/updateQuoteForm/UpdateQuoteForm";

export default function QuoteOptions({
  quoteId,
  onClose,
  typedT,
}: QuoteOptionsProps) {
  const {
    handleClose,
    isPopUp,
    check,
    handleOptionClick,
    handleSwitchToEdit,
    data,
  } = useQuoteOptions({ onClose, quoteId });

  return (
    <>
      <div className="flex flex-col bg-gray800  w-50  z-10  pl-8 py-6 rounded-lg gap-5">
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => {
            handleOptionClick("view");
          }}
        >
          <EyeIcon />
          <p className="text-white font-family-helvetica-geo font-normal">
            {typedT && typedT("viewQuote")}
          </p>
        </div>
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => {
            handleOptionClick("edit");
          }}
        >
          <EditIcon />
          <p className="text-white font-family-helvetica-geo font-normal">
            {typedT &&  typedT("edit")}
          </p>
        </div>
        <RemoveQuoteIcon id={quoteId} text={typedT && typedT("delete")} />
      </div>
      {isPopUp && check === "view" && (
        <InnerPagePopUpLayout
          onClose={handleClose}
          name={typedT && typedT("viewQuote")}
          removeSlot={<RemoveQuoteIcon id={quoteId} />}
          edit={EditIcon}
          quoteId={quoteId}
          onEditOpen={handleSwitchToEdit}
        >
          <GetQoute id={quoteId} />
        </InnerPagePopUpLayout>
      )}

      {isPopUp && check === "edit" && (
        <InnerPagePopUpLayout
          name={typedT && typedT("editQuote")}
          onClose={handleClose}
          removeSlot={<RemoveQuoteIcon id={quoteId} />}
        >
          <UpdateQuoteForm
            onClose={handleClose}
            typedT={typedT}
            defaultValues={
              data
                ? {
                    id: data.id,
                    quote_en: data.quote_en,
                    quote_ka: data.quote_ka,
                    movie_id: data.movie_id,
                    quote_image: data.image,
                  }
                : undefined
            }
          />
        </InnerPagePopUpLayout>
      )}
    </>
  );
}
