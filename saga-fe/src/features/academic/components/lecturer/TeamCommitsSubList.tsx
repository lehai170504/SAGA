"use client";

import { useState } from "react";
import { useTeamCommits } from "@/features/academic/api/useLecturerAcademic";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, GitCommit as GitCommitIcon, GitBranch } from "lucide-react";

export function TeamCommitsSubList({ teamId }: { teamId: string }) {
  const [commitPage, setCommitPage] = useState(0);
  const { data: commitsData, isLoading } = useTeamCommits(teamId, commitPage, 6);

  return (
    <div className="space-y-3 pt-1">
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
        <span>Lịch sử Git Commits ({commitsData?.totalElements ?? 0}):</span>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 py-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : !commitsData?.content || commitsData.content.length === 0 ? (
        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium py-4 text-center">
          Chưa có Git Commit nào được đẩy lên (pushed) từ nhóm này.
        </p>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {commitsData.content.map((commit) => {
              const formattedDate = commit.createdAt
                ? new Date(commit.createdAt).toLocaleString("vi-VN", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
                : "N/A";

              const shortHash = commit.hash
                ? commit.hash.length > 7
                  ? commit.hash.substring(0, 7)
                  : commit.hash
                : "commit";

              return (
                <div
                  key={commit.id}
                  className="p-3 rounded-xl bg-slate-50/90 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 space-y-2 hover:border-emerald-500/40 transition-all shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 text-[11px] font-mono font-extrabold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 rounded-md border border-emerald-200/60 dark:border-emerald-800/40 flex items-center gap-1">
                      <GitCommitIcon className="w-3 h-3" />
                      #{shortHash}
                    </span>

                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/40 flex items-center gap-1">
                      <GitBranch className="w-2.5 h-2.5" />
                      {commit.branchName || "main"}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-2">
                    {commit.message || "No commit message"}
                  </p>

                  <div className="flex flex-col gap-1 pt-1.5 border-t border-slate-100 dark:border-slate-800/60 text-[10px] text-slate-500 dark:text-slate-400">
                    <span className="font-mono truncate flex items-center gap-1">
                      ✉️ {commit.authorEmail || "N/A"}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500 font-medium">
                      🕒 {formattedDate}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {commitsData.totalPages > 1 && (
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="text-slate-400 text-[11px] font-medium">
                Trang <strong className="text-slate-700 dark:text-slate-300">{(commitsData.number ?? commitsData.pageable?.pageNumber ?? commitPage) + 1}</strong> / {commitsData.totalPages}
              </span>

              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={commitPage === 0}
                  onClick={() => setCommitPage((p) => Math.max(0, p - 1))}
                  className="h-6 px-2 text-[10px] font-semibold gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3 h-3" />
                  Trước
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={commitPage >= commitsData.totalPages - 1}
                  onClick={() => setCommitPage((p) => p + 1)}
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
