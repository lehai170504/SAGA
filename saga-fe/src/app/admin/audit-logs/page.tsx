"use client";

import { useState } from "react";
import { useAuditLogs } from "@/features/audit-logs/api/useAuditLogs";
import { AuditLogTable } from "@/features/audit-logs/components/AuditLogTable";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  Search,
  RotateCcw,
  Sparkles,
  Filter,
  User,
  Activity,
} from "lucide-react";

export default function AdminAuditLogsPage() {
  const [page, setPage] = useState(0);
  const [size] = useState(20);
  const [actionTypeInput, setActionTypeInput] = useState("");
  const [actorIdInput, setActorIdInput] = useState("");

  const [activeActionType, setActiveActionType] = useState("");
  const [activeActorId, setActiveActorId] = useState("");

  const { data: auditLogData, isLoading } = useAuditLogs({
    page,
    size,
    actionType: activeActionType || undefined,
    actorId: activeActorId || undefined,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(0);
    setActiveActionType(actionTypeInput.trim());
    setActiveActorId(actorIdInput.trim());
  };

  const handleResetFilters = () => {
    setActionTypeInput("");
    setActorIdInput("");
    setActiveActionType("");
    setActiveActorId("");
    setPage(0);
  };

  const isFiltered = !!activeActionType || !!activeActorId;

  return (
    <div className="p-6 md:p-8 w-full space-y-8 bg-slate-50/50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-indigo-50/90 via-blue-50/80 to-indigo-50/90 dark:from-slate-950 dark:via-indigo-950/90 dark:to-slate-950 p-6 md:p-8 rounded-3xl text-slate-900 dark:text-white shadow-md shadow-indigo-500/5 dark:shadow-xl dark:shadow-slate-900/10 border border-indigo-100/80 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 dark:bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-blue-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100/80 dark:bg-white/10 backdrop-blur-md border border-indigo-200/80 dark:border-white/15 text-indigo-700 dark:text-indigo-200 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-300" />
            <span>Hệ Thống Giám Sát Security & Traceability</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
            <ShieldCheck className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
            <span>Nhật Ký Hệ Thống (Audit Logs)</span>
          </h1>

          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Theo dõi thời gian thực toàn bộ lịch sử thao tác, truy vết hoạt động và thay đổi cấu hình dữ liệu của người dùng.
          </p>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <div className="p-4 rounded-2xl bg-white/80 dark:bg-white/10 backdrop-blur-md border border-indigo-100/80 dark:border-white/15 text-center min-w-[120px] shadow-sm">
            <span className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-200 block">Tổng Ghi Nhận</span>
            <span className="text-xl font-black text-slate-900 dark:text-white">{auditLogData?.totalElements ?? 0}</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="space-y-6">
        {/* Search & Filter Bar Card */}
        <Card className="border border-slate-200/80 dark:border-slate-800 shadow-md rounded-3xl bg-white dark:bg-slate-900 p-5">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-3 flex-1">
              {/* Action Type Filter Input */}
              <div className="relative w-full sm:w-1/2">
                <Activity className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Lọc theo Action Type (vd: CREATE, UPDATE)..."
                  value={actionTypeInput}
                  onChange={(e) => setActionTypeInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-2xl text-xs font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                />
              </div>

              {/* Actor ID Filter Input */}
              <div className="relative w-full sm:w-1/2">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Lọc theo Actor ID (UUID)..."
                  value={actorIdInput}
                  onChange={(e) => setActorIdInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-2xl text-xs font-medium outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 justify-end">
              {isFiltered && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleResetFilters}
                  className="rounded-2xl border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 gap-1.5 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Xóa Lọc</span>
                </Button>
              )}

              <Button
                type="submit"
                className="rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs gap-2 px-5 cursor-pointer shadow-md shadow-indigo-500/20"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Tìm Kiếm</span>
              </Button>
            </div>
          </form>
        </Card>

        {/* Audit Log Table Container */}
        <Card className="border border-slate-200/80 dark:border-slate-800 shadow-md rounded-3xl bg-white dark:bg-slate-900 overflow-hidden">
          <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-indigo-500" />
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Danh Sách Nhật Ký Hệ Thống
              </h2>
            </div>
            {isFiltered && (
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/40 text-[11px] font-bold">
                Đang áp dụng bộ lọc
              </span>
            )}
          </div>

          <AuditLogTable
            auditLogData={auditLogData}
            isLoading={isLoading}
            page={page}
            onPageChange={setPage}
          />
        </Card>
      </div>
    </div>
  );
}
