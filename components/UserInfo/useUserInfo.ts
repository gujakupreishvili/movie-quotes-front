import { useCheckRoute } from "@/hook/useCheckRoute"
import { useGetUserInfo } from "@/hook/UserHook/useGetUserInfo"

export const useUserInfo  = () => {
  const {data} = useGetUserInfo()
  const {isProfile} = useCheckRoute()

  return {
    data,
    isProfile
  }
}