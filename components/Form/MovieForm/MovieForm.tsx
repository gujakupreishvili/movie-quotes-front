import { Button, Input, UploadImg } from "@/components";
import { useLogin } from "../LoginForm/useLoginForm";

export default function MovieForm() {
  const {
    onSubmit,
    handleSubmit,
    register,
    errors,
    rememberMe,
    setRememberMe,
    typedT,
  } = useLogin();
  return (
    <form className="flex flex-col px-4 gap-4 overflow-y-auto max-h-[73vh] lg:max-h-screen">
      <div className="flex items-center justify-between border border-gray600 pr-2 rounded-xm">
        <Input
          type="string"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="Movie name"
          register={register("login")}
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          Eng
        </p>
      </div>
      <div className="flex items-center justify-between border border-gray600 pr-2">
        <Input
          type="string"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="ფილმის სახელი"
          register={register("login")}
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          ქარ
        </p>
      </div>
      <div className="flex items-center justify-between border border-gray600 pr-2 py-1">
        {" "}
        Categories
      </div>
      <div className="flex items-center justify-between border border-gray600 pr-2">
        <Input
          type="string"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="წელი/Year"
          register={register("login")}
        />
      </div>
      <div className="flex items-center justify-between border border-gray600 pr-2">
        <Input
          type="string"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="Director"
          register={register("login")}
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          Eng
        </p>
      </div>

      <div className="flex items-center justify-between border border-gray600 pr-2">
        <Input
          type="string"
          className="bg-slate border-none px-none text-white outline-none"
          placeholder="რეჟისორი"
          register={register("login")}
        />
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          ქარ
        </p>
      </div>

      <div className="flex items-start justify-between border border-gray600 pr-2 py-1">
        <textarea
          name=""
          id=""
          className="outline-none w-full placeholder:text-gray500 text-white pl-3"
          placeholder="Movie discription"
        ></textarea>
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          Eng
        </p>
      </div>

      <div className="flex items-start justify-between border border-gray600 pr-2 py-1">
        <textarea
          name=""
          id=""
          className="outline-none w-full placeholder:text-gray500 text-white pl-3"
          placeholder="ფილმის აღწერა"
        ></textarea>
        <p className="text-gray600 font-family-helvetica font-normal text-base">
          ქარ
        </p>
      </div>
      <UploadImg />
      <Button  type="button" className="bg-red  text-white font-family-helvetica text-xl rounded-sm  mb-10 py-2 flex items-center justify-center " text="Add movie" />
    </form>
  );
}
