import { GETNOTIFICATION_SHOW_QUETY_KEY } from "@/config/queryKeyConfig";
import { getNotificationRequest } from "@/services/getNotificationRequest";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";

export const useGetNotification = () => {
  const router = useRouter();
  const locale = router.locale || "en"
  const {data, isLoading, refetch} = useQuery({
    queryKey: [GETNOTIFICATION_SHOW_QUETY_KEY, locale],
    queryFn: () => getNotificationRequest(locale),
  });

  function timeAgo(dateString: string): string {
    const now = new Date();
    const past = new Date(dateString);
    const diffMs = now.getTime() - past.getTime();
  
    const minutes = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
    if (minutes < 1) return "now";
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hours ago`;
    return `${days} day ago`;
  }
  return {data, isLoading, timeAgo, refetch}

} 