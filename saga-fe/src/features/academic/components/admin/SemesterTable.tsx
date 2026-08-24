"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { PageResponse, Semester } from "@/features/academic/types";

interface SemesterTableProps {
  semesterData?: PageResponse<Semester>;
  isLoading: boolean;
  page: number;
  onPageChange: (newPage: number | ((prev: number) => number)) => void;
}

export function SemesterTable({
  semesterData,
  isLoading,
  page,
  onPageChange,
}: SemesterTableProps) {
  return (
    <>
      <Table>
        <TableHeader className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
          <TableRow className="hover:bg-transparent border-b border-slate-100 dark:border-slate-800">
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pl-6 py-4">Tên Học Kỳ</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-4">Mã Học Kỳ</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-4">Thời Gian</TableHead>
            <TableHead className="text-right font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pr-6 py-4">Trạng Thái</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i} className="animate-pulse border-b border-slate-100 dark:border-slate-800">
                <TableCell className="pl-6 py-4"><div className="w-32 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell><div className="w-16 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell><div className="w-48 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell className="pr-6 text-right"><div className="w-20 h-6 bg-slate-200 dark:bg-slate-800 rounded-full ml-auto" /></TableCell>
              </TableRow>
            ))
          ) : !semesterData?.content || semesterData.content.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-16 text-slate-400 dark:text-slate-500">
                Chưa có dữ liệu học kỳ nào.
              </TableCell>
            </TableRow>
          ) : (
            semesterData.content.map((sem) => {
              const startFormatted = sem.startDate
                ? new Date(sem.startDate).toLocaleDateString("vi-VN")
                : "N/A";
              const endFormatted = sem.endDate
                ? new Date(sem.endDate).toLocaleDateString("vi-VN")
                : "N/A";

              return (
                <TableRow key={sem.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-all duration-150 group border-b border-slate-100/60 dark:border-slate-800/60">
                  <TableCell className="pl-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs border border-indigo-100 dark:border-indigo-800/40 group-hover:scale-105 transition-transform shrink-0">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-slate-900 dark:text-slate-100 text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {sem.name}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="py-4">
                    <span className="px-3 py-1 text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-xl border border-indigo-200/80 dark:border-indigo-800/40">
                      {sem.code}
                    </span>
                  </TableCell>

                  <TableCell className="py-4">
                    <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                      {startFormatted} &mdash; {endFormatted}
                    </span>
                  </TableCell>

                  <TableCell className="pr-6 text-right">
                    <span className="px-3 py-1 text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 rounded-full border border-emerald-200/80 dark:border-emerald-800/40 inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Khả Dụng
                    </span>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      {semesterData && semesterData.totalPages > 0 && (
        <div className="p-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Trang <span className="font-bold text-slate-900 dark:text-slate-100">{semesterData.pageable.pageNumber + 1}</span> / {semesterData.totalPages}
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
              disabled={page >= semesterData.totalPages - 1}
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
