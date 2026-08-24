"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/features/auth/api/useAuth";
import { useState, useEffect } from "react";
import {
  GraduationCap,
  Users,
  LogOut,
  X,
  Shield,
  ChevronLeft,
  ChevronDown,
  Calendar,
  BookOpen,
  Layers,
  School,
  ShieldAlert,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { NotificationPopover } from "@/features/notifications/components/NotificationPopover";

interface NormalMenuItem {
  title: string;
  href: string;
  icon: React.ElementType;
  isDropdown?: false;
}

interface AdminSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
  onOpenProfile: () => void;
}

export function AdminSidebar({
  sidebarOpen,
  setSidebarOpen,
  isCollapsed,
  setIsCollapsed,
  onOpenProfile,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const isAcademicRouteActive = pathname.startsWith("/admin/academic");
  const [isAcademicDropdownOpen, setIsAcademicDropdownOpen] = useState(isAcademicRouteActive);

  const isUsersRouteActive = pathname.startsWith("/admin/users");
  const [, setIsUsersDropdownOpen] = useState(isUsersRouteActive);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isAcademicRouteActive) setIsAcademicDropdownOpen(true);
    if (isUsersRouteActive) setIsUsersDropdownOpen(true);
  }, [pathname, isAcademicRouteActive, isUsersRouteActive]);

  const menuItems = [
    {
      title: "Nhật Ký Hệ Thống",
      icon: ShieldAlert,
      href: "/admin/audit-logs",
      isDropdown: false,
    },
    {
      title: "Dữ Liệu Đào Tạo",
      icon: GraduationCap,
      isDropdown: true,
      isOpen: isAcademicDropdownOpen,
      isActive: isAcademicRouteActive,
      toggle: () => {
        if (isCollapsed) setIsCollapsed(false);
        setIsAcademicDropdownOpen((prev) => !prev);
      },
      subItems: [
        {
          title: "Học Kỳ",
          href: "/admin/academic",
          icon: Calendar,
        },
        {
          title: "Môn Học",
          href: "/admin/academic/subjects",
          icon: BookOpen,
        },
        {
          title: "Khóa Học",
          href: "/admin/academic/courses",
          icon: Layers,
        },
        {
          title: "Lớp Học",
          href: "/admin/academic/classes",
          icon: School,
        },
      ],
    },
    {
      title: "Quản Lý Người Dùng",
      icon: Users,
      href: "/admin/users",
      isDropdown: false,
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`relative fixed lg:static inset-y-0 left-0 z-50 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-r border-slate-200 dark:border-slate-800/80 flex flex-col transition-all duration-300 ease-in-out ${
          isCollapsed ? "w-20" : "w-64"
        } ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Toggle Button Floating on Middle Vertical Border */}
        <button
          onClick={() => setIsCollapsed((prev) => !prev)}
          className="hidden lg:flex items-center justify-center absolute top-1/2 -right-3.5 -translate-y-1/2 w-7 h-7 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white shadow-md cursor-pointer transition-all z-20"
          title={isCollapsed ? "Mở rộng Sidebar" : "Thu gọn Sidebar"}
        >
          <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${isCollapsed ? "rotate-180" : ""}`} />
        </button>

        {/* Brand Header */}
        <div className={`border-b border-slate-200 dark:border-slate-800 transition-all ${isCollapsed ? "py-3 px-2 flex flex-col items-center justify-center gap-2.5 min-h-[5rem]" : "h-16 flex items-center justify-between px-4"}`}>
          <Link href="/admin/audit-logs" className={`flex items-center group min-w-0 ${isCollapsed ? "justify-center" : "gap-3"}`}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform shrink-0">
              <Shield className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <div className="min-w-0 truncate">
                <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">SAGA</span>
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Admin Portal</span>
              </div>
            )}
          </Link>

          <div className={`flex items-center gap-1 shrink-0 ${isCollapsed ? "flex-col" : ""}`}>
            <NotificationPopover variant="sidebar-header" />
            {/* Close Button for Mobile */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
          {!isCollapsed && (
            <p className="px-3 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Quản Trị Hệ Thống
            </p>
          )}

          {menuItems.map((item, idx) => {
            const Icon = item.icon;

            // Handle Dropdown Submenu Header
            if (item.isDropdown) {
              const isParentActive = item.isActive;
              return (
                <div key={idx} className="space-y-1">
                  <button
                    type="button"
                    onClick={item.toggle}
                    title={isCollapsed ? item.title : undefined}
                    className={`w-full flex items-center rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      isCollapsed ? "justify-center p-3" : "justify-between px-3.5 py-2.5"
                    } ${
                      isParentActive
                        ? "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 font-semibold border border-indigo-100 dark:border-indigo-800/40"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 shrink-0 ${isParentActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"}`} />
                      {!isCollapsed && <span className="truncate">{item.title}</span>}
                    </div>
                    {!isCollapsed && (
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          item.isOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* Submenu Items list */}
                  {!isCollapsed && item.isOpen && item.subItems && (
                    <div className="pl-4 pr-1 py-1 space-y-1 border-l-2 border-slate-200 dark:border-slate-800 ml-5 transition-all">
                      {item.subItems.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        const SubIcon = sub.icon;
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                              isSubActive
                                ? "bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/25"
                                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-200"
                            }`}
                          >
                            <SubIcon className={`w-4 h-4 ${isSubActive ? "text-white" : "text-slate-400 dark:text-slate-500"}`} />
                            <span className="truncate">{sub.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            // Normal Non-Dropdown Item
            const normalItem = item as NormalMenuItem;
            const isActive = pathname === normalItem.href;
            return (
              <Link
                key={normalItem.href}
                href={normalItem.href}
                title={isCollapsed ? normalItem.title : undefined}
                className={`flex items-center gap-3 rounded-xl text-sm font-medium transition-all ${
                  isCollapsed ? "justify-center p-3" : "px-3.5 py-2.5"
                } ${
                  isActive
                    ? "bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/25"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? "text-white" : "text-slate-400 dark:text-slate-500"}`} />
                {!isCollapsed && <span className="truncate">{normalItem.title}</span>}
              </Link>
            );
          })}
        </div>

        {/* User Profile Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800">
          <div className={`flex items-center gap-3 rounded-xl ${isCollapsed ? "justify-center p-2" : "p-2 bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50"}`}>
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-3 min-w-0 text-left cursor-pointer hover:opacity-80 transition-opacity"
              title="Xem thông tin cá nhân"
            >
              {user?.picture ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.picture}
                  alt={user.name || "User"}
                  className="w-9 h-9 rounded-full object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {user?.name?.charAt(0) || "A"}
                </div>
              )}

              {!isCollapsed && (
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user?.name || "Administrator"}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{user?.email || "admin@fpt.edu.vn"}</p>
                </div>
              )}
            </button>

            {!isCollapsed && (
              <div className="flex items-center gap-1 shrink-0 ml-auto">
                <ThemeToggle />
                <button
                  onClick={() => logout()}
                  title="Đăng xuất"
                  className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 rounded-lg transition-colors shrink-0 cursor-pointer"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
