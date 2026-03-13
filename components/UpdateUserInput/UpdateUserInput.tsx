import { Button } from "@/components";
import { useUpdateUserInfo } from "@/hook/UserHook/useUpdateUserInfo";
import { UpdateUserInputProps } from "./type";

export default function UpdateUserInput({
  lable,
  field,
  onCancel,
}: UpdateUserInputProps) {
  const {
    register,
    handleSubmit,
    onSubmit,
    isPending,
    watch,
    setShowConfirm,
    showConfirm,
    errors,
    handleEditClick,
    typedT,
  } = useUpdateUserInfo(onCancel);
  const fieldValue = watch(field);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        {!showConfirm ? (
          <>
            <div className="bg-darkPurple rounded-tl-lg rounded-tr-lg flex flex-col justify-center items-center h-58.75 px-4">
              <div className="w-full">
                <p className="text-sm font-family-helvetica font-normal text-white">
                  {lable}
                </p>
                <input
                  className="bg-gray-300 h-10 rounded-sm w-full outline-none pl-3"
                  type={field === "password" ? "password" : "text"}
                  {...register(field)}
                />
                <p className="text-red300 font-family-helvetica text-sm pt-1">{errors[field]?.message}</p>
              </div>
              {field === "password" && (
                <>
                  <p className="text-start w-full mt-3 text-sm font-family-helvetica font-normal text-white">
                    {typedT("confrimNewPassword")}
                  </p>
                  <input
                    type="password"
                    className="bg-gray-300 h-10 rounded-sm w-full outline-none pl-3"
                    {...register("password_confirmation")}
                  />
                  <p className="text-red300 font-family-helvetica text-sm pt-1 w-full text-start">{errors?.password_confirmation?.message}</p>
                </>
              )}
            </div>
            <div className="flex items-center px-4 w-full justify-between mt-7">
              <p
                onClick={onCancel}
                className="text-gray500 text-lg font-family-helvetica font-normal"
              >
                {typedT("cancle")}
              </p>
              <Button
                type="button"
                text={typedT("edit")}
                onClick={() => handleEditClick(field, fieldValue)}
                className="bg-red text-white px-3 rounded-sm  h-9.5"
              />
            </div>
          </>
        ) : (
          <div
            className="fixed top-0 bottom-0 left-0 right-0 flex items-center justify-center"
            style={{
              background:
                "linear-gradient(rgba(24,22,35,0.45), rgba(25,23,37,0.45), rgba(13,11,20,0.45))",
            }}
          >
            <div className="bg-darkPurple relative  rounded-tl-lg rounded-tr-lg flex flex-col justify-center items-center h-58.75 px-4 w-[80%]">
              <p className="text-white text-lg font-family-helvetica text-center">
               {typedT("areYouSure")}
              </p>
              <div className="flex items-center px-4 w-full justify-between mt-7">
                <p
                  onClick={() => setShowConfirm(false)}
                  className="text-gray500 text-lg font-family-helvetica font-normal"
                >
               {typedT("cancle")}
                </p>
                <Button
                  type="submit"
                  text={isPending ? "Saving..." : typedT("saveChanges")}
                  className="bg-red text-white px-2 rounded-sm w-20.25 h-9.5"
                />
              </div>
            {errors.root &&  <p className="text-sm -mt-5 text-red absolute bottom-5 w-full text-center left-0">{errors.root.message}</p>}
            </div>
          </div>
        )}
      </form>
    </>
  );
}
