"use client";

import { useState } from "react";
import { useTeamTasks } from "@/features/academic/api/useLecturerAcademic";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Tag } from "lucide-react";

export function TeamTasksSubList({ teamId }: { teamId: string }) {
  const [taskPage, setTaskPage] = useState(0);
  const { data: tasksData, isLoading } = useTeamTasks(teamId, taskPage, 6);

  const totalPoints =
    tasksData?.content?.reduce((acc, t) => acc + (t.storyPoint || 0), 0) || 0;

  return (
    <div className="space-y-3 pt-1">
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
        <span>Công việc / Jira Tasks ({tasksData?.totalElements ?? 0}):</span>
        {totalPoints > 0 && (
          <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold rounded-md text-[10px] border border-indigo-200/60 dark:border-indigo-800/40">
            ⚡ {totalPoints} Story Points
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 py-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : !tasksData?.content || tasksData.content.length === 0 ? (
        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium py-4 text-center">
          Chưa có công việc (Jira Task) nào được phân công cho nhóm này.
        </p>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {tasksData.content.map((task) => {
              const statusUpper = (task.status || "").toUpperCase();
              let statusText = task.status || "N/A";
              let statusClass = "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700";

              if (statusUpper.includes("DONE") || statusUpper.includes("RESOLVED") || statusUpper.includes("CLOSED")) {
                statusText = "Hoàn thành";
                statusClass = "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800/40";
              } else if (statusUpper.includes("PROGRESS") || statusUpper.includes("DOING")) {
                statusText = "Đang làm";
                statusClass = "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200/60 dark:border-blue-800/40";
              } else if (statusUpper.includes("TODO") || statusUpper.includes("OPEN") || statusUpper.includes("BACKLOG")) {
                statusText = "Cần làm";
                statusClass = "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700";
              } else if (statusUpper.includes("BLOCK")) {
                statusText = "Nghẽn";
                statusClass = "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200/60 dark:border-rose-800/40";
              }

              return (
                <div
                  key={task.id}
                  className="p-3 rounded-xl bg-slate-50/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 space-y-2 hover:border-blue-500/40 transition-all shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 text-[11px] font-mono font-extrabold bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 rounded-md border border-blue-200/60 dark:border-blue-800/40">
                      {task.issueKey}
                    </span>

                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md border ${statusClass}`}>
                      {statusText}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1">
                    <span className="text-slate-500 dark:text-slate-400 font-semibold">
                      Story Point:
                    </span>
                    <span className="font-bold text-slate-900 dark:text-slate-100 bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 px-1.5 py-0.5 rounded-md border border-amber-200/50 dark:border-amber-800/40">
                      ⚡ {task.storyPoint ?? 0} SP
                    </span>
                  </div>

                  {task.labels && task.labels.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1.5 border-t border-slate-100 dark:border-slate-800/60">
                      {task.labels.map((lbl, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 text-[9px] font-medium bg-slate-200/60 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md flex items-center gap-1"
                        >
                          <Tag className="w-2.5 h-2.5 opacity-60" />
                          {lbl}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {tasksData.totalPages > 1 && (
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="text-slate-400 text-[11px] font-medium">
                Trang <strong className="text-slate-700 dark:text-slate-300">{(tasksData.number ?? tasksData.pageable?.pageNumber ?? taskPage) + 1}</strong> / {tasksData.totalPages}
              </span>

              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={taskPage === 0}
                  onClick={() => setTaskPage((p) => Math.max(0, p - 1))}
                  className="h-6 px-2 text-[10px] font-semibold gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3 h-3" />
                  Trước
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={taskPage >= tasksData.totalPages - 1}
                  onClick={() => setTaskPage((p) => p + 1)}
                  className="h-6 px-2 text-[10px] font-semibold gap-1 cursor-pointer"
                >
                  Sau
                  <ChevronRight className="w-3 h-3" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
