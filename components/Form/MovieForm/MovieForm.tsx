import { Button, Categories, Input, UploadImg } from "@/components";
import { useCreateMovie } from "@/hook/Movieshook/useCreateMovie";
import { MoviesProps } from "./type";

export default function MovieForm({ onClose, defaultValues }: MoviesProps) {
  const { register, handleSubmit, errors, onSubmit, typedT, isDirty } = useCreateMovie({
    onClose,
    defaultValues,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col px-4 gap-4 overflow-y-auto max-h-[73vh] lg:max-h-[83vh]"
    >
      <div
        className={`flex items-center justify-between border ${
          errors.title?.en ? "border-red300" : "border-gray600"
        }  pr-2 rounded-xm`}
      >
        {defaultValues && (
          <p  className="text-customGray w-45.5 lg:w-35 pl-3">Movie name:</p>
        )}
        <Input
          type="text"
          className={`bg-slate border-none px-none text-white placeholder:text-white  outline-none ${defaultValues && "pl-0"}`}
          placeholder={defaultValues ? "" : "Movie name"} 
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
          {defaultValues && (
          <p  className="text-customGray w-75 lg:w-55 pl-3">ფილმის სახელი:</p>
        )}
        <Input
          type="text"
          className={`bg-slate border-none px-none text-white placeholder:text-white outline-none ${defaultValues && "pl-0"}`}
          placeholder={defaultValues ? "" : "ფილმის სახელი"} 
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
        defaultGenres={defaultValues?.genres.map((g) => g.id)} 
      />
      {errors.genres && (
        <p className="text-red300 text-sm -mt-4">{errors.genres.message}</p>
      )}

      <div
        className={`flex items-center justify-between border ${
          errors.release_year ? "border-red300" : "border-gray600"
        }  pr-2`}
      >
         {defaultValues && (
          <p  className="text-customGray w-35.5 lg:w-29 pl-3">წელი/Year:</p>
        )}
        <Input
          type="text"
          className={`bg-slate border-none px-none text-white placeholder:text-white  outline-none ${defaultValues && "pl-0"}`}
          placeholder={defaultValues ? "" : "წელი/Year"}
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
        {defaultValues && (
          <p className="text-customGray w-30 lg:w-23 pl-3">Director:</p>
        )}
        <Input
          type="text"
          className={`bg-slate border-none px-none text-white placeholder:text-white  outline-none ${defaultValues && "pl-0"}`}
          placeholder={defaultValues ? "" : "Director"}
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
        {defaultValues && (
          <p className="text-customGray w-38 lg:w-30  pl-3">რეჟისორი:</p>
        )}
        <Input
          type="text"
          className={`bg-slate border-none px-none text-white outline-none placeholder:text-white  ${defaultValues && "pl-0"}`}
          placeholder={defaultValues ? "" : "რეჟისორი"}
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
        <div className="flex flex-col lg:flex-row w-full">
          {defaultValues && (
            <p  className="text-customGray w-22 px-3">description:</p>
          )}
        <textarea
          {...register("description.en")}
          className={`outline-none w-full placeholder:text-white text-white  ${defaultValues ? "pl-4" : "pl-3"} bg-transparent`}
          placeholder={defaultValues ? "" : "Movie description"}
        />
        </div>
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
        <div className="flex flex-col lg:flex-row w-full">
          {defaultValues && (
            <p  className="text-customGray w-47 lg:w-50 pl-3">ფილმის აღწერა:</p>
          )}
        <textarea
          {...register("description.ka")}
          className={`outline-none w-full placeholder:text-white text-white  ${defaultValues ? "pl-3 lg:pl-1 " : "pl-3"} bg-transparent`}
          placeholder={defaultValues ? "" : "ფილმის აღწერა"}
        />
        </div>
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
        disabled={(defaultValues && !isDirty)}
        className={` text-white font-family-helvetica text-xl rounded-sm mb-10 py-2 flex items-center justify-center ${defaultValues && !isDirty ? "bg-red200 cursor-not-allowed" : "bg-red hover:bg-red-400 cursor-poiner duration-200"}`}
        text={!defaultValues ? typedT("addMovie") : typedT("editMovie")}
      />
    </form>
  );
}
