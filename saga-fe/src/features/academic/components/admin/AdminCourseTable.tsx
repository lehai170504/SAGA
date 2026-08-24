"use client";

import React, { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Calendar,
  UserCheck,
  GraduationCap,
  UserPlus,
  FileUp,
  FileSpreadsheet,
  Loader2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PageResponse, Course } from "@/features/academic/types";
import { CourseStudentsSubTable } from "./CourseStudentsSubTable";

interface AdminCourseTableProps {
  courseData?: PageResponse<Course>;
  isLoading: boolean;
  page: number;
  onPageChange: (page: number | ((prev: number) => number)) => void;
  onAddStudent: (course: Course) => void;
  onImportRoster: (course: Course) => void;
  onDownloadTemplate: (courseId: string, courseName: string) => void;
  downloadingId: string | null;
}

export function AdminCourseTable({
  courseData,
  isLoading,
  page,
  onPageChange,
  onAddStudent,
  onImportRoster,
  onDownloadTemplate,
  downloadingId,
}: AdminCourseTableProps) {
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  const toggleExpandCourse = (courseId: string) => {
    setExpandedCourseId((prev) => (prev === courseId ? null : courseId));
  };

  return (
    <>
      <Table>
        <TableHeader className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
          <TableRow className="hover:bg-transparent border-b border-slate-100 dark:border-slate-800">
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pl-6 py-4">Tên Môn Học</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-4">Mã Lớp Học</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-4">Học Kỳ</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-4">Giảng Viên Phụ Trách</TableHead>
            <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pr-6 py-4 text-right">Thao Tác</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i} className="animate-pulse border-b border-slate-100 dark:border-slate-800">
                <TableCell className="pl-6 py-4"><div className="w-44 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell><div className="w-24 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell><div className="w-28 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell><div className="w-36 h-5 bg-slate-200 dark:bg-slate-800 rounded-md" /></TableCell>
                <TableCell className="pr-6 text-right"><div className="w-28 h-9 bg-slate-200 dark:bg-slate-800 rounded-xl ml-auto" /></TableCell>
              </TableRow>
            ))
          ) : !courseData?.content || courseData.content.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-16 text-slate-400 dark:text-slate-500">
                Chưa có dữ liệu khóa học nào.
              </TableCell>
            </TableRow>
          ) : (
            courseData.content.map((crs) => {
              const isDownloading = downloadingId === crs.id;
              const subjectTitle = crs.subjectName || "Khóa học";
              const isExpanded = expandedCourseId === crs.id;

              return (
                <React.Fragment key={crs.id}>
                  <TableRow className="hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-all duration-150 group border-b border-slate-100/60 dark:border-slate-800/60">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleExpandCourse(crs.id)}
                          title="Xem danh sách sinh viên ghi danh"
                          className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-all cursor-pointer border border-slate-200/60 dark:border-slate-700/60 shrink-0"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180 text-indigo-600 dark:text-indigo-400" : ""}`} />
                        </button>

                        <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs border border-indigo-100 dark:border-indigo-800/40 group-hover:scale-105 transition-transform shrink-0">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <span
                          onClick={() => toggleExpandCourse(crs.id)}
                          className="font-bold text-slate-900 dark:text-slate-100 text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors cursor-pointer"
                        >
                          {subjectTitle}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="py-4">
                      <span className="px-3 py-1 text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-xl border border-indigo-200/80 dark:border-indigo-800/40">
                        {crs.classCode || "N/A"}
                      </span>
                    </TableCell>

                    <TableCell className="py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {crs.semesterName || "N/A"}
                      </span>
                    </TableCell>

                    <TableCell className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs border border-blue-100 dark:border-blue-800/40 shrink-0">
                          <UserCheck className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {crs.instructorName || "Chưa phân công"}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="pr-6 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => toggleExpandCourse(crs.id)}
                          title="Xem danh sách sinh viên ghi danh"
                          className={`inline-flex items-center justify-center p-2 rounded-xl text-xs font-bold gap-1 transition-all duration-150 cursor-pointer border ${isExpanded
                              ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                              : "text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 border-slate-200 dark:border-slate-700"
                            }`}
                        >
                          <GraduationCap className="w-4 h-4" />
                          <span>Sinh Viên</span>
                        </button>

                        <button
                          onClick={() => onAddStudent(crs)}
                          title="Thêm sinh viên thủ công"
                          className="inline-flex items-center justify-center p-2 rounded-xl text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800/50 shadow-2xs hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
                        >
                          <UserPlus className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onImportRoster(crs)}
                          title="Import Danh Sách Sinh Viên (Excel)"
                          className="inline-flex items-center justify-center p-2 rounded-xl text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900/60 border border-teal-200 dark:border-teal-800/50 shadow-2xs hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
                        >
                          <FileUp className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onDownloadTemplate(crs.id, subjectTitle)}
                          disabled={isDownloading}
                          title="Tải Mẫu Danh Sách Sinh Viên (Excel)"
                          className="inline-flex items-center justify-center p-2 rounded-xl text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800/50 shadow-2xs hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer disabled:opacity-50"
                        >
                          {isDownloading ? (
                            <Loader2 className="w-4 h-4 animate-spin text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <FileSpreadsheet className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>

                  {/* Expandable Course Students SubTable */}
                  {isExpanded && (
                    <TableRow className="bg-slate-50/60 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800">
                      <TableCell colSpan={5} className="p-4 md:p-6">
                        <CourseStudentsSubTable courseId={crs.id} courseName={subjectTitle} />
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              );
            })
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      {courseData && courseData.totalPages > 1 && (
        <div className="p-5 md:p-6 bg-slate-50/40 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Trang <span className="font-bold text-slate-900 dark:text-slate-100">{(courseData.number ?? courseData.pageable?.pageNumber ?? page) + 1}</span> / {courseData.totalPages}
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 0}
              onClick={() => onPageChange((p) => Math.max(0, p - 1))}
              className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Trước
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= courseData.totalPages - 1}
              onClick={() => onPageChange((p) => p + 1)}
              className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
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
