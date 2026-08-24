"use client";

import { useState } from "react";
import { CourseTeam } from "@/features/academic/types";
import {
  useTeamDetails,
  useTeamMetrics,
  useUpdateTeamLeader,
} from "@/features/academic/api/useLecturerAcademic";
import { TeamTasksSubList } from "./TeamTasksSubList";
import { TeamCommitsSubList } from "./TeamCommitsSubList";
import { TeamAiProgressSubList } from "./TeamAiProgressSubList";
import {
  Users,
  ChevronDown,
  CheckSquare,
  GitCommit as GitCommitIcon,
  Activity,
  GitBranch,
  Sparkles,
  Crown,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

export function ExpandableTeamCard({
  courseId,
  team,
}: {
  courseId: string;
  team: CourseTeam;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"members" | "tasks" | "commits" | "ai-report">("members");
  const [updatingLeaderStudentId, setUpdatingLeaderStudentId] = useState<string | null>(null);

  const { data: teamDetails, isLoading } = useTeamDetails(courseId, team.id, isExpanded);
  const { data: metricsData } = useTeamMetrics(team.id, isExpanded);
  const { mutateAsync: updateTeamLeader, isPending: isUpdatingLeader } = useUpdateTeamLeader();

  const handleSetLeader = async (studentId: string, studentName: string) => {
    try {
      setUpdatingLeaderStudentId(studentId);
      await updateTeamLeader({
        courseId,
        teamId: team.id,
        newLeaderStudentId: studentId,
      });
      toast.success(`Đã bổ nhiệm ${studentName || "sinh viên"} làm Nhóm Trưởng mới!`);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg = apiErr?.response?.data?.message || "Không thể cập nhật Nhóm Trưởng mới.";
      toast.error(msg);
    } finally {
      setUpdatingLeaderStudentId(null);
    }
  };

  const teamDisplayName = team.name
    ? team.name.toLowerCase().startsWith("nhóm")
      ? team.name
      : `Nhóm ${team.name}`
    : "Nhóm chưa đặt tên";

  return (
    <div
      className={`rounded-2xl transition-all duration-300 border ${isExpanded
        ? "col-span-2 sm:col-span-3 bg-white dark:bg-slate-950 border-blue-500/50 shadow-md p-4 space-y-4"
        : "col-span-1 bg-slate-50/80 dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/60 hover:border-blue-500/50 p-3.5 flex flex-col justify-between shadow-2xs cursor-pointer"
        }`}
    >
      {/* Header / Clickable Area */}
      <div
        onClick={() => setIsExpanded((prev) => !prev)}
        className="flex items-center justify-between w-full cursor-pointer group"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-transform group-hover:scale-105 ${isExpanded
              ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md shadow-blue-500/20"
              : "bg-blue-600 dark:bg-blue-500 text-white shadow-xs"
              }`}
          >
            <Users className="w-4 h-4" />
          </div>
          <p className="text-sm font-extrabold text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {teamDisplayName}
          </p>
        </div>

        <button
          type="button"
          className="w-6 h-6 rounded-md bg-slate-200/60 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-transform shrink-0"
        >
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? "rotate-180 text-blue-600 dark:text-blue-400" : ""
              }`}
          />
        </button>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
          {/* KPI Metrics Summary Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800">
            {/* Total Tasks */}
            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                <CheckSquare className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Tổng Task</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">{metricsData?.totalTasks ?? 0}</p>
              </div>
            </div>

            {/* Total Commits */}
            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <GitCommitIcon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Tổng Commits</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">{metricsData?.totalCommits ?? 0}</p>
              </div>
            </div>

            {/* Synced Jira */}
            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-2xs">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${metricsData?.syncedJira
                ? "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400"
                : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                }`}>
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Trạng Thái Jira</p>
                <span className={`text-xs font-bold ${metricsData?.syncedJira ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"
                  }`}>
                  {metricsData?.syncedJira ? "Đã liên kết" : "Chưa liên kết"}
                </span>
              </div>
            </div>

            {/* Synced Github */}
            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-2xs">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${metricsData?.syncedGithub
                ? "bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400"
                : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                }`}>
                <GitBranch className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Trạng Thái GitHub</p>
                <span className={`text-xs font-bold ${metricsData?.syncedGithub ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"
                  }`}>
                  {metricsData?.syncedGithub ? "Đã liên kết" : "Chưa liên kết"}
                </span>
              </div>
            </div>
          </div>

          {/* Sub-Tab Navigation */}
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <button
              type="button"
              onClick={() => setActiveTab("members")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === "members"
                ? "bg-blue-600 dark:bg-blue-500 text-white shadow-xs"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Thành Viên ({teamDetails?.members?.length || 0})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("tasks")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === "tasks"
                ? "bg-blue-600 dark:bg-blue-500 text-white shadow-xs"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Công Việc & Tasks ({metricsData?.totalTasks ?? 0})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("commits")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === "commits"
                ? "bg-emerald-600 dark:bg-emerald-500 text-white shadow-xs"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400"
                }`}
            >
              <GitCommitIcon className="w-3.5 h-3.5" />
              <span>Git Commits ({metricsData?.totalCommits ?? 0})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("ai-report")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === "ai-report"
                ? "bg-purple-600 dark:bg-purple-500 text-white shadow-xs shadow-purple-500/20"
                : "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/40 hover:bg-purple-100 dark:hover:bg-purple-900/60 hover:text-purple-900 dark:hover:text-purple-100"
                }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-500 dark:text-purple-300 animate-pulse" />
              <span>Báo Cáo AI</span>
            </button>
          </div>

          {/* Sub-Tab Content */}
          {activeTab === "members" ? (
            isLoading ? (
              <div className="space-y-2 py-2">
                <div className="h-4 w-36 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-md" />
                <div className="h-12 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
              </div>
            ) : !teamDetails ? (
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                Chưa có dữ liệu thành viên trong nhóm này.
              </p>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <span>
                    Danh sách thành viên ({teamDetails.members?.length || 0}):
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {teamDetails.members?.map((mem) => {
                    const isLeader = teamDetails.leaderId === mem.id;
                    const isThisStudentUpdating = updatingLeaderStudentId === mem.id;
                    return (
                      <div
                        key={mem.id}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${isLeader
                          ? "bg-blue-50/70 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800/60"
                          : "bg-slate-50 dark:bg-slate-900 border-slate-200/60 dark:border-slate-800/60"
                          }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {mem.picture ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={mem.picture}
                              alt={mem.name}
                              className="w-8 h-8 rounded-full object-cover shrink-0"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0">
                              {mem.name?.charAt(0)?.toUpperCase() || "S"}
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                                {mem.name || "N/A"}
                              </span>
                              {isLeader && (
                                <span className="px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider bg-amber-500 text-white rounded-md flex items-center gap-1 shrink-0">
                                  <Crown className="w-2.5 h-2.5" />
                                  Leader
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate">
                              {mem.email}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 flex items-center gap-2 text-right">
                          {!isLeader && (
                            <button
                              type="button"
                              onClick={() => handleSetLeader(mem.id, mem.name)}
                              disabled={isUpdatingLeader}
                              title="Bổ nhiệm sinh viên này làm Leader nhóm"
                              className="px-2 py-1 rounded-lg text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-500 hover:text-white text-amber-700 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/40 flex items-center gap-1 transition-all cursor-pointer disabled:opacity-50"
                            >
                              {isThisStudentUpdating ? (
                                <Loader2 className="w-3 h-3 animate-spin text-amber-600" />
                              ) : (
                                <Crown className="w-3 h-3 text-amber-500 hover:text-white" />
                              )}
                              <span>Chọn Leader</span>
                            </button>
                          )}

                          <span
                            className={`px-2 py-0.5 font-bold rounded-md text-[10px] border ${mem.status?.toUpperCase() === "INACTIVE"
                              ? "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200/60 dark:border-rose-800/40"
                              : mem.status?.toUpperCase() === "PENDING"
                                ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/60 dark:border-amber-800/40"
                                : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800/40"
                              }`}
                          >
                            {mem.status?.toUpperCase() === "INACTIVE"
                              ? "Ngưng hoạt động"
                              : mem.status?.toUpperCase() === "PENDING"
                                ? "Chờ xử lý"
                                : "Hoạt động"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
          ) : activeTab === "tasks" ? (
            <TeamTasksSubList teamId={team.id} />
          ) : activeTab === "commits" ? (
            <TeamCommitsSubList teamId={team.id} />
          ) : (
            <TeamAiProgressSubList teamId={team.id} />
          )}
        </div>
      )}
    </div>
  );
}
