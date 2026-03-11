import { EditIcon, EyeIcon, GetQoute, TrashIcon } from "@/components";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";
import { QuoteOptionsProps } from "./type";
import { useQuoteOptions } from "./useQuoteOptios";
import UpdateQuoteForm from "@/components/Form/updateQuoteForm/UpdateQuoteForm";

export default function QuoteOptions({ quoteId, onClose }: QuoteOptionsProps) {
  const {
    setCheck,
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
          className="flex items-center gap-4"
          onClick={() => {
            handleOptionClick("view");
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
            handleOptionClick("edit");
          }}
        >
          <EditIcon />
          <p className="text-white font-family-helvetica-geo font-normal">
            Edit
          </p>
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
        <InnerPagePopUpLayout
          onClose={handleClose}
          removeIcon={TrashIcon}
          edit={EditIcon}
          quoteId={quoteId}
          onEditOpen={handleSwitchToEdit}
        >
          <GetQoute id={quoteId} />
        </InnerPagePopUpLayout>
      )}

      {isPopUp && check === "edit" && (
        <InnerPagePopUpLayout
          name="View quote"
          onClose={handleClose}
          removeIcon={TrashIcon}
        >
          <UpdateQuoteForm
            onClose={handleClose}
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
