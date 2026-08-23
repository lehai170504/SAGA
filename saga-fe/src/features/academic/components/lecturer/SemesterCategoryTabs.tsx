"use client";

import { Semester } from "@/features/academic/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Layers, Calendar, History, ChevronDown } from "lucide-react";

interface SemesterCategoryTabsProps {
  allSemesters: Semester[];
  selectedSemester: string;
  onSemesterChange: (semesterId: string) => void;
}

export function SemesterCategoryTabs({
  allSemesters,
  selectedSemester,
  onSemesterChange,
}: SemesterCategoryTabsProps) {
  const MAX_VISIBLE_SEMESTERS = 10;
  const recentSemesters = allSemesters.slice(0, MAX_VISIBLE_SEMESTERS);
  const olderSemesters = allSemesters.slice(MAX_VISIBLE_SEMESTERS);

  const selectedOlderSem = olderSemesters.find((s) => s.id === selectedSemester);

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 scrollbar-none">
      <button
        onClick={() => onSemesterChange("ALL")}
        className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 shrink-0 cursor-pointer flex items-center gap-1.5 ${
          selectedSemester === "ALL"
            ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md shadow-blue-500/20 scale-[1.02]"
            : "bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400"
        }`}
      >
        <Layers className="w-3.5 h-3.5" />
        <span>Tất cả Học Kỳ</span>
      </button>

      {/* Recent 10 Semesters */}
      {recentSemesters.map((sem) => {
        const isActive = selectedSemester === sem.id;
        return (
          <button
            key={sem.id}
            onClick={() => onSemesterChange(sem.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 shrink-0 cursor-pointer flex items-center gap-1.5 ${
              isActive
                ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md shadow-blue-500/20 scale-[1.02]"
                : "bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400"
            }`}
          >
            <Calendar className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-blue-500"}`} />
            <span>{sem.name}</span>
            {sem.code && (
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                }`}
              >
                {sem.code}
              </span>
            )}
          </button>
        );
      })}

      {/* Older Semesters Dropdown if > 10 */}
      {olderSemesters.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 shrink-0 cursor-pointer flex items-center gap-1.5 ${
              selectedOlderSem
                ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md shadow-blue-500/20 scale-[1.02]"
                : "bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400"
            }`}
          >
            <History className={`w-3.5 h-3.5 ${selectedOlderSem ? "text-white" : "text-slate-400"}`} />
            <span>
              {selectedOlderSem ? selectedOlderSem.name : "Học Kỳ Cũ Hơn"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 opacity-75" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56 rounded-2xl max-h-60 overflow-y-auto">
            {olderSemesters.map((sem) => (
              <DropdownMenuItem
                key={sem.id}
                onClick={() => onSemesterChange(sem.id)}
                className={`cursor-pointer text-xs font-medium flex items-center justify-between p-2.5 rounded-xl ${
                  selectedSemester === sem.id
                    ? "bg-blue-50 dark:bg-blue-950/60 font-bold text-blue-600 dark:text-blue-400"
                    : ""
                }`}
              >
                <span>{sem.name}</span>
                {sem.code && (
                  <span className="text-[10px] font-mono text-slate-400">
                    {sem.code}
                  </span>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
