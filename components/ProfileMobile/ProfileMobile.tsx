import { ArrowLeftIcon, AvatarUpload, UpdateUserInput } from "@/components";
import { ROUTES } from "@/config/routesConfig";
import { useGetUserInfo } from "@/hook/UserHook/useGetUserInfo";
import Link from "next/link";

export default function ProfileMobile() {
  const {
    data,
    loginWithGoogle,
    activeEdit,
    handleSetActiveEdit,
    handleCancelEdit,
    typedT,
    isLocalAvatar
  } = useGetUserInfo();

  return (
    <div className="lg:hidden flex flex-col w-full">
      <Link href={ROUTES.NEWSFEED} className="mx-4 mb-8">
        <ArrowLeftIcon />
      </Link>
      {activeEdit ? (
        <UpdateUserInput
          lable={
            activeEdit === "username"
              ? typedT("enternewUserName")
              : activeEdit === "email"
              ? typedT("enternewEmail")
              : typedT("enternewPassword")
          }
          field={
            activeEdit === "username"
              ? "name"
              : activeEdit === "email"
              ? "email"
              : "password"
          }
          onCancel={handleCancelEdit}
        />
      ) : (
        <div className="w-full bg-darkPurple flex flex-col justify-start items-center pt-6 px-4 rounded-tl-2xl rounded-tr-2xl">
          {!loginWithGoogle ? (
            <AvatarUpload currentAvatar={data?.data.avatar ?? ""} />
          ) : (
            <img
              src={data?.data.avatar}
              alt="profile img"
              className="w-47 h-47 rounded-[97px]"
              referrerPolicy="no-referrer"
            />
          )}
          <div className={`flex flex-col gap-8 w-full  ${(loginWithGoogle || isLocalAvatar) && "mt-6"}`}>
            <div className="flex flex-col w-full">
              <p className="text-white text-base font-family-helvetica font-normal">
               {typedT("userName")}
              </p>
              <div className="flex items-center justify-between pb-4 border-b border-gray600 pt-2">
                <p className="text-white text-lg font-family-helvetica font-normal">
                  {data?.data.name}
                </p>
                {!loginWithGoogle && (
                  <p
                    onClick={() => handleSetActiveEdit("username")}
                    className="text-gray500 font-family-helvetica font-normal"
                  >
                    {typedT("edit")}
                  </p>
                )}
              </div>
            </div>

            <div
              className={`flex flex-col w-full ${loginWithGoogle && !isLocalAvatar && "mb-34"}`}
            >
              <p className="text-white text-base font-family-helvetica font-normal">
             { typedT("email")}
              </p>
              <div className="flex items-center justify-between pb-4 border-b border-gray600 pt-2">
                <p className="text-white text-lg font-family-helvetica font-normal">
                  {data?.data.email}
                </p>
                {!loginWithGoogle && (
                  <p
                    onClick={() => handleSetActiveEdit("email")}
                    className="text-gray500 font-family-helvetica font-normal"
                  >
                    {typedT("edit")}
                  </p>
                )}
              </div>
            </div>
            {isLocalAvatar && (
              <div className="flex flex-col w-full mb-10">
                <p className="text-white text-base font-family-helvetica font-normal">
                  {typedT("password")}
                </p>
                <div className="flex items-center justify-between pb-4 border-b border-gray600 pt-2">
                  <p className="text-white text-lg font-family-helvetica font-normal">
                    ••••••••••••
                  </p>
                  {!loginWithGoogle && (
                    <p
                      onClick={() => handleSetActiveEdit("password")}
                      className="text-gray500 font-family-helvetica font-normal"
                    >
                      {typedT("edit")}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
