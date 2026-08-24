import { axiosClient } from "@/lib/axios";
import { NotificationPageResponse, ApiResponse } from "../types";

export const notificationApi = {
  getNotifications: async (page = 0, size = 20) => {
    const { data } = await axiosClient.get<ApiResponse<NotificationPageResponse>>(
      `/notifications?page=${page}&size=${size}`
    );
    return data.data;
  },

  getUnreadCount: async () => {
    const { data } = await axiosClient.get<ApiResponse<number>>("/notifications/unread-count");
    return data.data;
  },

  markAsRead: async (id: string) => {
    const { data } = await axiosClient.put<ApiResponse<void>>(`/notifications/${id}/read`);
    return data.data;
  },

  markAllAsRead: async () => {
    const { data } = await axiosClient.put<ApiResponse<void>>("/notifications/read-all");
    return data.data;
  },
};
