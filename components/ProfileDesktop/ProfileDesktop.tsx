import { useGetUserInfo } from "@/hook/UserHook/useGetUserInfo";
import {
  AvatarUploadDesktop,
  Button,
  UpdateUserInputDesktop,
  PasswordRulse
} from "@/components";


export default function ProfileDesktop() {
  const {
    data,
    isEditing,
    handleSetActiveEditDesktop,
    handleCancel,
    getField,
    getLabel,
    onSubmit,
    handleSubmit,
    register,
    errors,
    avatarPreview,
    setAvatarPreview,
    showButtons,
    watch,
    loginWithGoogle,
    typedT,
    isLocalAvatar
  } = useGetUserInfo();
  return (
    <div className="hidden lg:flex w-full flex-col">
      <p className="text-white font-family-helvetica mb-34 text-lg px-4 w-full text-start">
       {typedT("myProfile")}
      </p>
      <form
        onSubmit={handleSubmit((data) => {
          onSubmit(data);
        })}
      >
        <div className="bg-slate w-[65%] max-w-245 flex flex-col items-center gap-10 pb-30 rounded-lg">
          <AvatarUploadDesktop
            currentAvatar={data?.data.avatar ?? ""}
            preview={avatarPreview}
            register={register}
            onFileChange={(file) => setAvatarPreview(URL.createObjectURL(file))}
            googleLogin={loginWithGoogle}
          />

          <div className="flex flex-col w-[80%]">
            <p className="text-white font-family-helvetica text-base">
             {typedT("userName")}
            </p>
            <div className="flex items-center gap-6">
              <p className="bg-gray-300 text-black w-[80%] h-10 flex items-center rounded-sm px-4">
                {data?.data.name}
              </p>
              {!loginWithGoogle && (
                <p
                  onClick={() => handleSetActiveEditDesktop("username")}
                  className="text-white font-family-helvetica font-medium cursor-pointer"
                >
                  {typedT("edit")}
                </p>
              )}
            </div>
            {isEditing("username") && (
              <UpdateUserInputDesktop
                lable={getLabel("username")}
                field={getField("username")}
                register={register}
                errors={errors}
              />
            )}
          </div>

          <div className="flex flex-col w-[80%]">
            <p className="text-white font-family-helvetica text-base">{typedT("email")}</p>
            <div className="flex items-center gap-6">
              <p className="bg-gray-300 text-black w-[80%] h-10 flex items-center rounded-sm px-4">
                {data?.data.email}
              </p>
              {!loginWithGoogle && (
                <p
                  onClick={() => handleSetActiveEditDesktop("email")}
                  className="text-white font-family-helvetica font-medium cursor-pointer"
                >
                  {typedT("edit")}
                </p>
              )}
            </div>
            {isEditing("email") && (
              <UpdateUserInputDesktop
                lable={getLabel("email")}
                field={getField("email")}
                register={register}
                errors={errors}
              />
            )}
          </div>
          {isLocalAvatar && (
            <div className="flex flex-col w-[80%]">
              <p className="text-white font-family-helvetica text-base">
                {typedT("password")}
              </p>
              <div className="flex items-center gap-6">
                <p className="bg-gray-300 text-black w-[80%] h-10 flex items-center rounded-sm px-4 text-2xl">
                  ••••••••••••
                </p>
                {!loginWithGoogle && (
                  <p
                    onClick={() => handleSetActiveEditDesktop("password")}
                    className="text-white font-family-helvetica font-medium cursor-pointer"
                  >
                    {typedT("edit")}
                  </p>
                )}
              </div>
              {isEditing("password") && <PasswordRulse watch={watch} />}
              {isEditing("password") && (
                <UpdateUserInputDesktop
                  lable={getLabel("password")}
                  field={getField("password")}
                  register={register}
                  errors={errors}
                />
              )}
               {errors.root &&  <p className="text-sm  text-red  w-full text-start mt-3">{errors.root.message}</p>}
            </div>
          )}
        </div>
        {showButtons && (
          <div className="flex gap-4 w-[65%] justify-end mt-13 mb-30">
            <Button
              type="button"
              onClick={() => {
                handleCancel();
                setAvatarPreview("");
              }}
              className="text-white font-family-helvetica font-medium cursor-pointer"
              text={typedT("cancle")}
            />
            <Button
              type="submit"
              className="bg-red text-white  font-medium text-base h-10 rounded-sm px-2"
              text={typedT("saveChanges")}
            />
          </div>
        )}
      </form>
    </div>
  );
}
