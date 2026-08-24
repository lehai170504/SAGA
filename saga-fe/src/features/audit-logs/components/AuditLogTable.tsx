"use client";

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { AuditLogItem, AuditLogPageResponse } from "../types";
import {
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  Eye,
  Copy,
  Check,
  Calendar,
  User,
  Tag,
  Code2,
} from "lucide-react";
import { toast } from "sonner";

interface AuditLogTableProps {
  auditLogData?: AuditLogPageResponse;
  isLoading: boolean;
  page: number;
  onPageChange: (newPage: number | ((prev: number) => number)) => void;
}

export function AuditLogTable({
  auditLogData,
  isLoading,
  page,
  onPageChange,
}: AuditLogTableProps) {
  const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success("Đã sao chép vào bộ nhớ tạm!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getActionBadgeClass = (actionType: string) => {
    const act = (actionType || "").toUpperCase();
    if (act.includes("CREATE") || act.includes("ADD") || act.includes("INSERT")) {
      return "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/40";
    }
    if (act.includes("UPDATE") || act.includes("EDIT") || act.includes("MODIFY")) {
      return "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200/80 dark:border-blue-800/40";
    }
    if (act.includes("DELETE") || act.includes("REMOVE")) {
      return "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200/80 dark:border-rose-800/40";
    }
    if (act.includes("LOGIN") || act.includes("AUTH")) {
      return "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-800/40";
    }
    return "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700";
  };

  return (
    <>
      <Table>
        <TableHeader className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
          <TableRow className="hover:bg-transparent border-b border-slate-100 dark:border-slate-800">
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pl-6 py-4">Thời Gian</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-4">Hành Động (Action)</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-4">Actor ID</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-4">Target Entity ID</TableHead>
            <TableHead className="text-right font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pr-6 py-4">Chi Tiết</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <TableRow key={i} className="animate-pulse border-b border-slate-100 dark:border-slate-800">
                <TableCell className="pl-6 py-4"><div className="w-32 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell><div className="w-24 h-6 bg-slate-200 dark:bg-slate-800 rounded-full" /></TableCell>
                <TableCell><div className="w-28 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell><div className="w-28 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell className="pr-6 text-right"><div className="w-20 h-8 bg-slate-200 dark:bg-slate-800 rounded-xl ml-auto" /></TableCell>
              </TableRow>
            ))
          ) : !auditLogData?.content || auditLogData.content.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-16 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400 border border-slate-200 dark:border-slate-700">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Chưa có nhật ký ghi nhận (Audit Logs) nào.</p>
              </TableCell>
            </TableRow>
          ) : (
            auditLogData.content.map((log) => {
              const formattedDate = log.createdAt
                ? new Date(log.createdAt).toLocaleString("vi-VN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })
                : "N/A";

              const shortActorId = log.actorId
                ? `${log.actorId.substring(0, 8)}...`
                : "System / Anonymous";

              const shortTargetId = log.targetEntityId
                ? `${log.targetEntityId.substring(0, 8)}...`
                : "N/A";

              return (
                <TableRow
                  key={log.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-all duration-150 group border-b border-slate-100/60 dark:border-slate-800/60"
                >
                  <TableCell className="pl-6 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {formattedDate}
                    </span>
                  </TableCell>

                  <TableCell className="py-4">
                    <span className={`px-3 py-1 text-xs font-mono font-bold rounded-xl border ${getActionBadgeClass(log.actionType)}`}>
                      {log.actionType || "UNKNOWN"}
                    </span>
                  </TableCell>

                  <TableCell className="py-4">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-mono text-xs text-slate-800 dark:text-slate-200 font-bold">
                        {shortActorId}
                      </span>
                      {log.actorId && (
                        <button
                          onClick={() => handleCopy(log.actorId, `actor-${log.id}`)}
                          className="p-1 rounded-md text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          title="Sao chép Actor ID"
                        >
                          {copiedId === `actor-${log.id}` ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="py-4">
                    <div className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                        {shortTargetId}
                      </span>
                      {log.targetEntityId && (
                        <button
                          onClick={() => handleCopy(log.targetEntityId!, `target-${log.id}`)}
                          className="p-1 rounded-md text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          title="Sao chép Target Entity ID"
                        >
                          {copiedId === `target-${log.id}` ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="pr-6 py-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedLog(log)}
                      className="rounded-xl border border-indigo-200/60 dark:border-indigo-800/40 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/40 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white text-xs font-bold gap-1.5 transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Xem Chi Tiết</span>
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      {auditLogData && auditLogData.totalPages > 0 && (
        <div className="p-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Trang <span className="font-bold text-slate-900 dark:text-slate-100">{(auditLogData.number ?? auditLogData.pageable?.pageNumber ?? page) + 1}</span> / {auditLogData.totalPages}
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 0}
              onClick={() => onPageChange((p) => Math.max(0, p - 1))}
              className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Trước
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= auditLogData.totalPages - 1}
              onClick={() => onPageChange((p) => p + 1)}
              className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Sau
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* JSON Details Dialog Modal */}
      <Dialog open={!!selectedLog} onOpenChange={(open) => !open && setSelectedLog(null)}>
        <DialogContent className="sm:max-w-[620px] p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl">
          <DialogHeader className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold border border-indigo-100 dark:border-indigo-800/40">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="text-lg font-black text-slate-900 dark:text-white">
                  Chi Tiết Audit Log Entry
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-500 dark:text-slate-400">
                  ID: <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{selectedLog?.id}</span>
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {selectedLog && (
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">Action Type</span>
                  <span className={`px-2 py-0.5 rounded-lg font-mono font-bold border text-[11px] ${getActionBadgeClass(selectedLog.actionType)}`}>
                    {selectedLog.actionType}
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">Thời Gian</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {new Date(selectedLog.createdAt).toLocaleString("vi-VN")}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Actor ID:</span>
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
                  <span className="truncate">{selectedLog.actorId || "N/A"}</span>
                  {selectedLog.actorId && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(selectedLog.actorId, "modal-actor")}
                      className="h-6 px-2 text-[10px]"
                    >
                      {copiedId === "modal-actor" ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    </Button>
                  )}
                </div>
              </div>

              {selectedLog.targetEntityId && (
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Target Entity ID:</span>
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
                    <span className="truncate">{selectedLog.targetEntityId}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(selectedLog.targetEntityId!, "modal-target")}
                      className="h-6 px-2 text-[10px]"
                    >
                      {copiedId === "modal-target" ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Payload / Details JSON:</span>
                <pre className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs max-h-64 overflow-auto leading-relaxed border border-slate-800">
                  {JSON.stringify(selectedLog.details || {}, null, 2)}
                </pre>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <Button
              onClick={() => setSelectedLog(null)}
              className="rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs"
            >
              Đóng
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
