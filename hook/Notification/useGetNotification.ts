import { GETNOTIFICATION_SHOW_QUETY_KEY } from "@/config/queryKeyConfig";
import { getNotificationRequest } from "@/services/getNotificationRequest";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";

export const useGetNotification = () => {
  const router = useRouter();
  const locale = router.locale || "en"
  const {data, isLoading} = useQuery({
    queryKey: [GETNOTIFICATION_SHOW_QUETY_KEY, locale],
    queryFn: () => getNotificationRequest(locale),
  });
  return {data, isLoading}

} 