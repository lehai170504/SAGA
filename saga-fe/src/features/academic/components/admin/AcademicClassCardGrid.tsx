"use client";

import { Button } from "@/components/ui/button";
import { School, ChevronLeft, ChevronRight, Edit2, Trash2 } from "lucide-react";
import { PageResponse, AcademicClass } from "@/features/academic/types";

interface AcademicClassCardGridProps {
  classData?: PageResponse<AcademicClass>;
  isLoading: boolean;
  page: number;
  onPageChange: (newPage: number | ((prev: number) => number)) => void;
  onEditClass: (cls: AcademicClass) => void;
  onDeleteClass: (cls: AcademicClass) => void;
}

export function AcademicClassCardGrid({
  classData,
  isLoading,
  page,
  onPageChange,
  onEditClass,
  onDeleteClass,
}: AcademicClassCardGridProps) {
  return (
    <>
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-800 flex items-center gap-3 h-20"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-700 shrink-0" />
              <div className="space-y-1.5 flex-1">
                <div className="w-20 h-4 bg-slate-200 dark:bg-slate-700 rounded-md" />
                <div className="w-12 h-3 bg-slate-200/60 dark:bg-slate-800 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      ) : !classData?.content || classData.content.length === 0 ? (
        <div className="text-center py-16 space-y-3">
          <div className="w-14 h-14 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700">
            <School className="w-7 h-7" />
          </div>
          <p className="text-base font-bold text-slate-800 dark:text-slate-200">Chưa có dữ liệu lớp học nào</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm mx-auto">
            Nhấn nút &quot;Thêm Lớp Học Mới&quot; ở góc trên để khởi tạo danh sách mã lớp học đầu tiên.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {classData.content.map((cls) => (
            <div
              key={cls.id}
              className="group relative flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-indigo-300 dark:hover:border-indigo-800/80 shadow-xs hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs border border-indigo-100 dark:border-indigo-800/40 group-hover:scale-105 group-hover:bg-indigo-600 group-hover:text-white transition-all shrink-0">
                  <School className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <p className="font-extrabold font-mono text-slate-900 dark:text-white text-base tracking-wide group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                    {cls.classCode}
                  </p>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    Academic Class
                  </span>
                </div>
              </div>

              {/* Actions: Edit & Delete Icon Buttons */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => onEditClass(cls)}
                  title="Chỉnh sửa mã lớp"
                  className="p-1.5 rounded-xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDeleteClass(cls)}
                  title="Xóa lớp học"
                  className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {classData && classData.totalPages > 0 && (
        <div className="mt-8 pt-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Trang <span className="font-bold text-slate-900 dark:text-slate-100">{classData.pageable.pageNumber + 1}</span> / {classData.totalPages}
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
              disabled={page >= classData.totalPages - 1}
              onClick={() => onPageChange((p) => p + 1)}
              className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Sau
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
