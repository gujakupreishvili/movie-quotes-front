import { Button, Input, UploadImg } from "@/components";
import { useCreateMovie } from "@/hook/Movieshook/useCreateMovie";

export default function MovieForm() {
  const { register, handleSubmit, errors, onSubmit } = useCreateMovie();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col px-4 gap-4 overflow-y-auto max-h-[73vh] lg:max-h-screen"
    >
      <div className="flex items-center justify-between border border-gray600 pr-2 rounded-xm">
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
        <p className="text-red text-sm">{errors.title.en.message}</p>
      )}
      <div className="flex items-center justify-between border border-gray600 pr-2">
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
        <p className="text-red text-sm">{errors.title.ka.message}</p>
      )}

      <div className="flex items-center justify-between border border-gray600 pr-2 py-1">
        Categories
      </div>
 {/* i will add categories now i have default value */}
      <input
        type="hidden"
        value={1}
        {...register("genres", {
          setValueAs: (v) => [Number(v)],
        })}
      />
      <div className="flex items-center justify-between border border-gray600 pr-2">
        <Input
          type="text"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="წელი/Year"
          register={register("release_year", { valueAsNumber: true })}
        />
      </div>
      {errors.release_year && (
        <p className="text-red text-sm">{errors.release_year.message}</p>
      )}
      <div className="flex items-center justify-between border border-gray600 pr-2">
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
        <p className="text-red text-sm">{errors.director.en.message}</p>
      )}
      <div className="flex items-center justify-between border border-gray600 pr-2">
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
        <p className="text-red text-sm">{errors.director.ka.message}</p>
      )}
      <div className="flex items-start justify-between border border-gray600 pr-2 py-1">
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
        <p className="text-red text-sm">{errors.description.en.message}</p>
      )}
      <div className="flex items-start justify-between border border-gray600 pr-2 py-1">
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
        <p className="text-red text-sm">{errors.description.ka.message}</p>
      )}
      <UploadImg register={register("poster")} />
      {errors.poster && (
        <p className="text-red text-sm">{errors.poster.message as string}</p>
      )}

      <Button
        type="submit"
        className="bg-red text-white font-family-helvetica text-xl rounded-sm mb-10 py-2 flex items-center justify-center"
        text="Add movie"
      />
    </form>
  );
}
