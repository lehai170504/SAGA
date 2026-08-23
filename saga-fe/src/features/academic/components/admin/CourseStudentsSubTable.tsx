"use client";

import { useState } from "react";
import { useCourseStudents } from "@/features/academic/api/useAcademic";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { GraduationCap, Search, X, ChevronLeft, ChevronRight } from "lucide-react";

export function CourseStudentsSubTable({ courseId, courseName }: { courseId: string; courseName: string }) {
  const [studentPage, setStudentPage] = useState(0);
  const [studentSearch, setStudentSearch] = useState("");

  const { data: studentData, isLoading } = useCourseStudents(courseId, studentPage, 5, studentSearch);

  return (
    <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-4 shadow-inner">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            Danh Sách Sinh Viên Ghi Danh: <span className="text-indigo-600 dark:text-indigo-400">{courseName}</span>
          </h4>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-48">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm tên, email..."
              value={studentSearch}
              onChange={(e) => {
                setStudentSearch(e.target.value);
                setStudentPage(0);
              }}
              className="w-full pl-8 pr-7 py-1 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-indigo-500"
            />
            {studentSearch && (
              <button
                onClick={() => setStudentSearch("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <span className="px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-[11px] rounded-full border border-indigo-100 dark:border-indigo-800/40 shrink-0">
            {studentData?.totalElements ?? 0} Sinh viên
          </span>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2 py-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-10 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : !studentData?.content || studentData.content.length === 0 ? (
        <div className="text-center py-6 text-xs text-slate-400 dark:text-slate-500 font-medium">
          Chưa có sinh viên nào ghi danh trong khóa học này.
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/60 dark:bg-slate-900/60">
                <TableRow className="border-b border-slate-100 dark:border-slate-800 hover:bg-transparent">
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-slate-500 py-2">Sinh Viên</TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-slate-500 py-2">Email</TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-slate-500 py-2">Vai Trò</TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-slate-500 py-2 text-right">Trạng Thái</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentData.content.map((stu) => (
                  <TableRow key={stu.id} className="border-b border-slate-100/50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/40">
                    <TableCell className="py-2.5">
                      <div className="flex items-center gap-2.5">
                        {stu.picture ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={stu.picture} alt={stu.name} className="w-7 h-7 rounded-full object-cover shrink-0" />
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0">
                            {stu.name?.charAt(0)?.toUpperCase() || "S"}
                          </div>
                        )}
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{stu.name || "N/A"}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-2.5 text-xs text-slate-600 dark:text-slate-400 font-mono">{stu.email}</TableCell>
                    <TableCell className="py-2.5 text-xs">
                      <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold rounded-md text-[10px] border border-blue-200/60 dark:border-blue-800/40">
                        {stu.role?.toUpperCase() === "STUDENT"
                          ? "Sinh Viên"
                          : stu.role?.toUpperCase() === "LECTURER"
                          ? "Giảng Viên"
                          : stu.role?.toUpperCase() === "ADMIN"
                          ? "Quản Trị Viên"
                          : stu.role || "Sinh Viên"}
                      </span>
                    </TableCell>
                    <TableCell className="py-2.5 text-right text-xs">
                      <span
                        className={`px-2 py-0.5 font-bold rounded-md text-[10px] border ${
                          stu.status?.toUpperCase() === "INACTIVE"
                            ? "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200/60 dark:border-rose-800/40"
                            : stu.status?.toUpperCase() === "PENDING"
                            ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/60 dark:border-amber-800/40"
                            : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800/40"
                        }`}
                      >
                        {stu.status?.toUpperCase() === "INACTIVE"
                          ? "Ngưng hoạt động"
                          : stu.status?.toUpperCase() === "PENDING"
                          ? "Chờ xử lý"
                          : "Hoạt động"}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Student Pagination */}
          {studentData.totalPages > 1 && (
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="text-slate-500 font-medium">
                Trang <strong className="text-slate-800 dark:text-slate-200">{(studentData.number ?? studentData.pageable?.pageNumber ?? studentPage) + 1}</strong> / {studentData.totalPages}
              </span>

              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={studentPage === 0}
                  onClick={() => setStudentPage((p) => Math.max(0, p - 1))}
                  className="h-7 px-2.5 rounded-lg text-xs font-semibold gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3 h-3" />
                  Trước
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={studentPage >= studentData.totalPages - 1}
                  onClick={() => setStudentPage((p) => p + 1)}
                  className="h-7 px-2.5 rounded-lg text-xs font-semibold gap-1 cursor-pointer"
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
