import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationApi } from "./notificationApi";

export const useNotifications = (page = 0, size = 20, enabled = true) => {
  return useQuery({
    queryKey: ["notifications", page, size],
    queryFn: () => notificationApi.getNotifications(page, size),
    enabled,
    refetchInterval: 30000, // Poll every 30 seconds for new notifications
  });
};

export const useUnreadNotificationCount = (enabled = true) => {
  return useQuery({
    queryKey: ["notifications-unread-count"],
    queryFn: () => notificationApi.getUnreadCount(),
    enabled,
    refetchInterval: 15000, // Poll count every 15 seconds
  });
};

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationApi.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notifications-unread-count"] });
    },
  });
};

export const useMarkAllNotificationsAsRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => notificationApi.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notifications-unread-count"] });
    },
  });
};
