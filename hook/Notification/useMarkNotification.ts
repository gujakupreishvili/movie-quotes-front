import { GETNOTIFICATION_SHOW_QUETY_KEY } from "@/config/queryKeyConfig";
import { markNotification } from "@/services/markNotificationRequest";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useMarkNotification = () => {
  const queryClient = useQueryClient();
  const { mutate: markLike } = useMutation({
    mutationFn: () => markNotification(),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GETNOTIFICATION_SHOW_QUETY_KEY],
      });
    },
  });
  return {
    markLike,
  };
};
