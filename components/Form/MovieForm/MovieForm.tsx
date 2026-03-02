import { Button, Categories, Input, UploadImg } from "@/components";
import { useCreateMovie } from "@/hook/Movieshook/useCreateMovie";
import { MoviesProps } from "./type";

export default function MovieForm({ onClose, defaultValues }: MoviesProps) {
  const { register, handleSubmit, errors, onSubmit, typedT } = useCreateMovie({
    onClose,
    defaultValues,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col px-4 gap-4 overflow-y-auto max-h-[73vh] lg:max-h-[90vh]"
    >
      <div
        className={`flex items-center justify-between border ${
          errors.title?.en ? "border-red300" : "border-gray600"
        }  pr-2 rounded-xm`}
      >
        <Input
          type="text"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="Movie name"
          register={register("title.en")}
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          Eng
        </p>
      </div>
      {errors.title?.en && (
        <p className="text-red300 text-sm -mt-4">{errors.title.en.message}</p>
      )}
      <div
        className={`flex items-center justify-between border ${
          errors.title?.ka ? "border-red300" : "border-gray600"
        }  pr-2 rounded-xm`}
      >
        <Input
          type="text"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="ფილმის სახელი"
          register={register("title.ka")}
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          ქარ
        </p>
      </div>
      {errors.title?.ka && (
        <p className="text-red300 text-sm -mt-4">{errors.title.ka.message}</p>
      )}
      <Categories
        register={register("genres")}
        typedT={typedT}
        hasError={!!errors.genres}
      />
      {errors.genres && (
        <p className="text-red300 text-sm -mt-4">{errors.genres.message}</p>
      )}

      <div
        className={`flex items-center justify-between border ${
          errors.release_year ? "border-red300" : "border-gray600"
        }  pr-2`}
      >
        <Input
          type="text"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="წელი/Year"
          register={register("release_year", { valueAsNumber: true })}
        />
      </div>
      {errors.release_year && (
        <p className="text-red300 text-sm -mt-4">
          {errors.release_year.message}
        </p>
      )}
      <div
        className={`flex items-center justify-between border ${
          errors.director?.en ? "border-red300" : "border-gray600 "
        } pr-2`}
      >
        <Input
          type="text"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="Director"
          register={register("director.en")}
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          Eng
        </p>
      </div>
      {errors.director?.en && (
        <p className="text-red300 text-sm -mt-4">
          {errors.director.en.message}
        </p>
      )}
      <div
        className={`flex items-center justify-between border ${
          errors.director?.ka ? "border-red300" : "border-gray600 "
        } pr-2`}
      >
        <Input
          type="text"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="რეჟისორი"
          register={register("director.ka")}
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          ქარ
        </p>
      </div>
      {errors.director?.ka && (
        <p className="text-red300 text-sm -mt-4">
          {errors.director.ka.message}
        </p>
      )}
      <div
        className={`flex items-start justify-between border ${
          errors.description?.en ? "border-red300" : "border-gray600 "
        } pr-2 py-1`}
      >
        <textarea
          {...register("description.en")}
          className="outline-none w-full placeholder:text-gray500 text-white pl-3 bg-transparent"
          placeholder="Movie description"
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          Eng
        </p>
      </div>
      {errors.description?.en && (
        <p className="text-red300 text-sm -mt-4">
          {errors.description.en.message}
        </p>
      )}
      <div
        className={`flex items-start justify-between border ${
          errors.description?.ka ? "border-red300" : "border-gray600 "
        } pr-2 py-1`}
      >
        <textarea
          {...register("description.ka")}
          className="outline-none w-full placeholder:text-gray500 text-white pl-3 bg-transparent"
          placeholder="ფილმის აღწერა"
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          ქარ
        </p>
      </div>
      {errors.description?.ka && (
        <p className="text-red300 text-sm -mt-4">
          {errors.description.ka.message}
        </p>
      )}
      <UploadImg
        register={register("poster")}
        typedT={typedT}
        hasError={!!errors.poster}
        currentImage={defaultValues?.poster_url}
      />
      {errors.poster && (
        <p className="text-red300 text-sm -mt-4">
          {errors.poster.message as string}
        </p>
      )}

      <Button
        type="submit"
        className="bg-red text-white font-family-helvetica text-xl rounded-sm mb-10 py-2 flex items-center justify-center"
        text={typedT("addMovie")}
      />
    </form>
  );
}
