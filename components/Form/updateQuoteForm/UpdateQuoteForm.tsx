import { useUpdateQuoteForm } from "./useUpdateQuoteForm";
import { QuoteFormProps } from "@/components/Form/QuoteForm/type";
import EdutQuoteUploadPhoto from "@/components/EditQuoteUploadPhoto/EdutQuoteUploadPhoto";

export default function UpdateQuoteForm({
  onClose,
  defaultValues,
  typedT
}: QuoteFormProps) {
  const { register, errors, onSubmit, isPending, isDirty} = useUpdateQuoteForm({
    onClose,
    defaultValues,
  });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4  px-4">
     <div className="flex flex-col gap">
      <div className="flex w-full relative bg-transparent border border-gray600 rounded">
      <textarea
        {...register("quote.en")}
        placeholder="Quote in English "
        className=" text-white px-4 py-2 outline-none w-[90%]"
      />
      <p className="absolute right-2 top-2 text-gray500">Eng</p>
      </div>
      {errors.quote?.en && (
        <p className="text-red-500">{errors.quote.en.message}</p>
      )}
     </div>

     <div className="flex flex-col gap">
      <div className="flex w-full relative bg-transparent border border-gray600 rounded">
      <textarea
        {...register("quote.ka")}
        placeholder="Quote in English "
        className=" text-white px-4 py-2 outline-none w-[90%]"
      />
      <p className="absolute right-2 top-2 text-gray500">ქარ</p>
      </div>
      {errors.quote?.ka && (
        <p className="text-red-500">{errors.quote.ka.message}</p>
      )}
     </div>
      <EdutQuoteUploadPhoto 
         typedT={typedT}
          register={register("quote_image")}
          hasError={!!errors.quote_image?.message}
          currentImage={defaultValues?.quote_image}
       />

      <button
        type="submit"
        disabled={isPending || !isDirty}
        className={`text-white  ${!isDirty ? "bg-red200 cursor-not-allowed" : "bg-red hover:bg-red-400 duration-200 cursor-pointer"} py-2 rounded mb-10`}
      >
        {(typedT && typedT("saveChange"))}
      </button>
    </form>
  );
}
