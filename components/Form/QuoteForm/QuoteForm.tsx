import { useCreateQuote } from "@/hook/NewsFeedhook/useCreateQuote";
import { Close } from "./type";
import { Button, ChooseMovie, MovieForQuote, UploadImg } from "@/components";

export default function QuoteForm({ onClose }: Close) {
  const { register, handleSubmit, errors, onSubmit, typedT, movieId } =
    useCreateQuote({ onClose });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`flex flex-col px-4 gap-4 ${
        movieId ? "h-[70vh]" : "lg:h-[60vh] h-[70vh] "
      }  overflow-y-auto`}
    >
      {movieId && <MovieForQuote />}

      <div
        className={`flex flex-col gap-4 ${
          movieId ? "flex-col-reverse lg:flex-col" : ""
        }`}
      >
        <div className="flex flex-col gap-4">
          <div
            className={`flex items-start justify-between border pr-2 py-1 ${
              errors.quote?.en ? "border-red300" : "border-gray600"
            }`}
          >
            <textarea
              {...register("quote.en")}
              className="outline-none w-full placeholder:text-gray500 text-white pl-3 bg-transparent h-20"
              placeholder="Start create new quote"
            />
            <p className="text-gray600 font-family-helvetica font-normal text-base">
              Eng
            </p>
          </div>
          {errors.quote?.en && (
            <p className="text-red300 text-sm -mt-4">
              {errors.quote.en.message}
            </p>
          )}

          <div
            className={`flex items-start justify-between border pr-2 py-1 ${
              errors.quote?.ka ? "border-red300" : "border-gray600"
            }`}
          >
            <textarea
              {...register("quote.ka")}
              className="outline-none w-full placeholder:text-gray500 text-white pl-3 bg-transparent h-20"
              placeholder="ახალი ციტატა"
            />
            <p className="text-gray600 font-family-helvetica font-normal text-base">
              ქარ
            </p>
          </div>
          {errors.quote?.ka && (
            <p className="text-red300 text-sm -mt-4">
              {errors.quote.ka.message}
            </p>
          )}
        </div>

        <div>
          <UploadImg
            register={register("quote_image")}
            hasError={!!errors.quote_image}
            typedT={typedT}
          />
          {errors.quote_image && (
            <p className="text-red300 text-sm mt-1">
              {errors.quote_image.message as string}
            </p>
          )}
        </div>
      </div>

      {!movieId && (
        <>
          <ChooseMovie register={register("movie_id")} typedT={typedT} />
          {errors.movie_id && (
            <p className="text-red300 text-sm -mt-4">
              {errors.movie_id.message as string}
            </p>
          )}
        </>
      )}

      <Button
        text={typedT("post")}
        type="submit"
        className="bg-red text-white font-family-helvetica text-xl rounded-sm mb-10 py-2 flex items-center justify-center hover:bg-red-400 cursor-poiner duration-200"
      />
    </form>
  );
}
