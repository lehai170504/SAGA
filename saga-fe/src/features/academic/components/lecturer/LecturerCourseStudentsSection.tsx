"use client";

import { useState } from "react";
import { useLecturerCourseStudents } from "@/features/academic/api/useLecturerAcademic";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { GraduationCap, Search, X, ChevronLeft, ChevronRight } from "lucide-react";

export function LecturerCourseStudentsSection({ courseId, className = "" }: { courseId: string; className?: string }) {
  const [studentPage, setStudentPage] = useState(0);
  const [studentSearch, setStudentSearch] = useState("");

  const { data: studentData, isLoading } = useLecturerCourseStudents(
    courseId,
    studentPage,
    10,
    studentSearch
  );

  return (
    <Card className={`border border-slate-200/80 dark:border-slate-800 shadow-md rounded-3xl bg-white dark:bg-slate-900 transition-colors overflow-hidden ${className}`}>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-4 p-6">
        <div>
          <CardTitle className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Danh Sách Sinh Viên Trong Khóa Học
          </CardTitle>
          <CardDescription className="text-xs text-slate-500 dark:text-slate-400">
            Danh sách tất cả sinh viên đã ghi danh tham gia lớp học này.
          </CardDescription>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-56">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm sinh viên, email..."
              value={studentSearch}
              onChange={(e) => {
                setStudentSearch(e.target.value);
                setStudentPage(0);
              }}
              className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-blue-500"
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

          <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold text-xs rounded-full border border-blue-100 dark:border-blue-800/40 shrink-0">
            {studentData?.totalElements ?? 0} Sinh viên
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-12 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : !studentData?.content || studentData.content.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 dark:text-slate-500 font-medium">
            Chưa có dữ liệu sinh viên trong danh sách khóa học này.
          </div>
        ) : (
          <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
            <Table>
              <TableHeader className="bg-slate-50/90 dark:bg-slate-800/90 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-10 backdrop-blur-md">
                <TableRow className="hover:bg-transparent border-b border-slate-100 dark:border-slate-800">
                  <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pl-6 py-3.5">
                    Sinh Viên
                  </TableHead>
                  <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-3.5">
                    Email
                  </TableHead>
                  <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-3.5">
                    Vai Trò
                  </TableHead>
                  <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pr-6 py-3.5 text-right">
                    Trạng Thái
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentData.content.map((stu) => (
                  <TableRow
                    key={stu.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-all border-b border-slate-100/60 dark:border-slate-800/60"
                  >
                    <TableCell className="pl-6 py-3.5">
                      <div className="flex items-center gap-3">
                        {stu.picture ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={stu.picture}
                            alt={stu.name}
                            className="w-8 h-8 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs shrink-0">
                            {stu.name?.charAt(0)?.toUpperCase() || "S"}
                          </div>
                        )}
                        <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                          {stu.name || "N/A"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3.5 text-xs text-slate-600 dark:text-slate-400 font-mono">
                      {stu.email}
                    </TableCell>
                    <TableCell className="py-3.5 text-xs">
                      <span className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold rounded-lg text-[10px] border border-blue-200/60 dark:border-blue-800/40">
                        {stu.role?.toUpperCase() === "STUDENT"
                          ? "Sinh Viên"
                          : stu.role?.toUpperCase() === "LECTURER"
                            ? "Giảng Viên"
                            : stu.role?.toUpperCase() === "ADMIN"
                              ? "Quản Trị Viên"
                              : stu.role || "Sinh Viên"}
                      </span>
                    </TableCell>
                    <TableCell className="pr-6 py-3.5 text-right text-xs">
                      <span
                        className={`px-2.5 py-1 font-bold rounded-lg text-[10px] border ${stu.status?.toUpperCase() === "INACTIVE"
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
        )}
      </CardContent>

      {/* Pagination */}
      {studentData && studentData.totalPages > 1 && (
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Trang{" "}
            <span className="font-bold text-slate-900 dark:text-slate-100">
              {(studentData.number ?? studentData.pageable?.pageNumber ?? studentPage) + 1}
            </span>{" "}
            / {studentData.totalPages}
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={studentPage === 0}
              onClick={() => setStudentPage((p) => Math.max(0, p - 1))}
              className="h-7 text-xs cursor-pointer font-medium"
            >
              <ChevronLeft className="w-3.5 h-3.5 mr-1" />
              Trước
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={studentPage >= studentData.totalPages - 1}
              onClick={() => setStudentPage((p) => p + 1)}
              className="h-7 text-xs cursor-pointer font-medium"
            >
              Sau
              <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
