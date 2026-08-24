"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Book, Edit2, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { PageResponse, Subject } from "@/features/academic/types";

interface SubjectTableProps {
  subjectData?: PageResponse<Subject>;
  isLoading: boolean;
  page: number;
  onPageChange: (newPage: number | ((prev: number) => number)) => void;
  onEditSubject: (subject: Subject) => void;
  onDeleteSubject: (subject: Subject) => void;
}

export function SubjectTable({
  subjectData,
  isLoading,
  page,
  onPageChange,
  onEditSubject,
  onDeleteSubject,
}: SubjectTableProps) {
  return (
    <>
      <Table>
        <TableHeader className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
          <TableRow className="hover:bg-transparent border-b border-slate-100 dark:border-slate-800">
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pl-6 py-4">Mã Môn Học</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-4">Tên Môn Học</TableHead>
            <TableHead className="text-right font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pr-6 py-4">Thao Tác</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i} className="animate-pulse border-b border-slate-100 dark:border-slate-800">
                <TableCell className="pl-6 py-4"><div className="w-24 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell><div className="w-48 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell className="pr-6 text-right"><div className="w-24 h-8 bg-slate-200 dark:bg-slate-800 rounded-xl ml-auto" /></TableCell>
              </TableRow>
            ))
          ) : !subjectData?.content || subjectData.content.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3} className="text-center py-16 text-slate-400 dark:text-slate-500">
                Chưa có dữ liệu môn học nào.
              </TableCell>
            </TableRow>
          ) : (
            subjectData.content.map((sub) => {
              const code = sub.subjectCode || sub.code || "N/A";
              const name = sub.subjectName || sub.name || "N/A";
              return (
                <TableRow key={sub.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-all duration-150 group border-b border-slate-100/60 dark:border-slate-800/60">
                  <TableCell className="pl-6 py-4">
                    <span className="px-3 py-1 text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-xl border border-indigo-200/80 dark:border-indigo-800/40">
                      {code}
                    </span>
                  </TableCell>

                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs border border-blue-100 dark:border-blue-800/40 group-hover:scale-105 transition-transform shrink-0">
                        <Book className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-slate-900 dark:text-slate-100 text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {name}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="pr-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Chỉnh sửa môn học"
                        onClick={() => onEditSubject(sub)}
                        className="group p-2 rounded-xl text-indigo-600 dark:text-indigo-400 bg-indigo-50/80 dark:bg-indigo-950/50 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white border border-indigo-200/60 dark:border-indigo-800/50 shadow-2xs hover:shadow-md hover:shadow-indigo-500/20 hover:scale-[1.08] active:scale-[0.95] transition-all duration-200 cursor-pointer"
                      >
                        <Edit2 className="w-4 h-4 group-hover:-rotate-12 transition-transform duration-200" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Xóa môn học"
                        onClick={() => onDeleteSubject(sub)}
                        className="group p-2 rounded-xl text-rose-600 dark:text-rose-400 bg-rose-50/80 dark:bg-rose-950/50 hover:bg-rose-600 hover:text-white dark:hover:bg-rose-600 dark:hover:text-white border border-rose-200/60 dark:border-rose-800/50 shadow-2xs hover:shadow-md hover:shadow-rose-500/20 hover:scale-[1.08] active:scale-[0.95] transition-all duration-200 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      {subjectData && subjectData.totalPages > 0 && (
        <div className="p-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Trang <span className="font-bold text-slate-900 dark:text-slate-100">{subjectData.pageable.pageNumber + 1}</span> / {subjectData.totalPages}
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
              disabled={page >= subjectData.totalPages - 1}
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
