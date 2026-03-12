import { GETNOTIFICATION_SHOW_QUETY_KEY } from "@/config/queryKeyConfig";
import { getNotificationRequest } from "@/services/getNotificationRequest";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { headerTranslateType } from "@/types/HeaderTranslateType/headerTranstaletType";

export const useGetNotification = () => {
  const router = useRouter();
  const locale = router.locale || "en";
  const { t } = useTranslation("header");
  const typedT = t as (key: keyof headerTranslateType) => string;
  const { data, isLoading , refetch} = useQuery({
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
    if (minutes < 60) return `${minutes} ${typedT("minAgo")}`;
    if (hours < 24) return `${hours} ${typedT("hourAgo")}`;
    return `${days} ${typedT("dayAgo")}`;
  }
  return { data, isLoading, timeAgo, refetch, typedT };
};
