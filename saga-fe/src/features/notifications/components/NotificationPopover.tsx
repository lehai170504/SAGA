"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import {
  useNotifications,
  useUnreadNotificationCount,
  useMarkNotificationAsRead,
  useMarkAllNotificationsAsRead,
} from "../api/useNotifications";
import {
  Bell,
  CheckCheck,
  Sparkles,
  GitBranch,
  Activity,
  AlertTriangle,
  Info,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

interface NotificationPopoverProps {
  variant?: "header" | "sidebar" | "sidebar-header";
  isCollapsed?: boolean;
}

export function NotificationPopover({
  variant = "header",
  isCollapsed = false,
}: NotificationPopoverProps) {
  const { data: unreadCountData } = useUnreadNotificationCount(true);
  const { data: notificationsData, isLoading } = useNotifications(0, 15, true);
  const { mutateAsync: markAsRead } = useMarkNotificationAsRead();
  const { mutateAsync: markAllAsRead, isPending: isMarkingAll } = useMarkAllNotificationsAsRead();

  const unreadCount = typeof unreadCountData === "number" ? unreadCountData : Number(unreadCountData) || 0;

  const handleMarkAsRead = async (id: string, currentlyRead?: boolean) => {
    if (currentlyRead) return;
    try {
      await markAsRead(id);
      toast.success("Đã đánh dấu là đã đọc");
    } catch {
      toast.error("Không thể đánh dấu đã đọc.");
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
      toast.success("Đã đánh dấu tất cả thông báo là đã đọc!");
    } catch {
      toast.error("Không thể đánh dấu tất cả đã đọc.");
    }
  };

  const getTypeIcon = (type?: string) => {
    const t = (type || "").toUpperCase();
    if (t.includes("AI")) return <Sparkles className="w-4 h-4 text-purple-500" />;
    if (t.includes("GITHUB") || t.includes("GIT")) return <GitBranch className="w-4 h-4 text-emerald-500" />;
    if (t.includes("JIRA")) return <Activity className="w-4 h-4 text-blue-500" />;
    if (t.includes("ALERT") || t.includes("WARNING")) return <AlertTriangle className="w-4 h-4 text-amber-500" />;
    return <Info className="w-4 h-4 text-indigo-500" />;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={
          variant === "sidebar"
            ? `relative flex items-center rounded-xl text-sm font-medium transition-all cursor-pointer ${
                isCollapsed ? "justify-center p-2.5" : "px-3.5 py-2.5 justify-between w-full"
              } text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200`
            : variant === "sidebar-header"
            ? "relative p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-200 dark:border-slate-800 transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer shadow-2xs shrink-0"
            : "relative p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 transition-all outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer shadow-2xs"
        }
        title="Thông báo"
      >
        {variant === "sidebar" ? (
          <>
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white font-bold text-[9px] flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-sm animate-pulse">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </div>
              {!isCollapsed && <span className="truncate">Thông Báo</span>}
            </div>

            {!isCollapsed && unreadCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 text-[10px] font-bold">
                {unreadCount} mới
              </span>
            )}
          </>
        ) : (
          <>
            <Bell className="w-4 h-4 text-slate-600 dark:text-slate-300" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-4 px-1 rounded-full bg-rose-500 text-white font-bold text-[10px] flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-sm animate-pulse">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={variant === "header" ? "end" : "start"}
        className="w-80 sm:w-96 p-0 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-[100]"
      >
        {/* Popover Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-900/60">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-indigo-500" />
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Thông Báo
            </h3>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/40">
                {unreadCount} chưa đọc
              </span>
            )}
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={handleMarkAllAsRead}
              disabled={isMarkingAll}
              className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer disabled:opacity-50"
            >
              {isMarkingAll ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <CheckCheck className="w-3.5 h-3.5" />
              )}
              <span>Đọc tất cả</span>
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
          {isLoading ? (
            <div className="p-6 space-y-3">
              <div className="h-10 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
              <div className="h-10 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
            </div>
          ) : !notificationsData?.content || notificationsData.content.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto opacity-80" />
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Không có thông báo mới</p>
              <p className="text-[11px] text-slate-400">Bạn đã cập nhật toàn bộ tin tức hệ thống.</p>
            </div>
          ) : (
            notificationsData.content.map((item) => {
              const isRead = item.read ?? item.isRead ?? false;
              const formattedTime = item.createdAt
                ? new Date(item.createdAt).toLocaleString("vi-VN", {
                    day: "2-digit",
                    month: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "";

              return (
                <div
                  key={item.id}
                  onClick={() => handleMarkAsRead(item.id, isRead)}
                  className={`p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                    !isRead
                      ? "bg-indigo-50/40 dark:bg-indigo-950/20 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  }`}
                >
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 shrink-0 shadow-2xs">
                    {getTypeIcon(item.type)}
                  </div>

                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-xs font-bold truncate ${!isRead ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}>
                        {item.title || "Thông báo hệ thống"}
                      </p>
                      {!isRead && (
                        <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0" />
                      )}
                    </div>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-2">
                      {item.message}
                    </p>

                    {formattedTime && (
                      <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pt-0.5">
                        {formattedTime}
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
