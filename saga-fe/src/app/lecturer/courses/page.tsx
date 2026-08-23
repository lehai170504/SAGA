"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sparkles,
  Search,
  BookOpen,
  Calendar,
  ArrowRight,
  School,
  ChevronLeft,
  ChevronRight,
  X,
  Layers,
  ChevronDown,
  History,
} from "lucide-react";
import { useLecturerCourses } from "@/features/academic/api/useLecturerAcademic";
import { useSemesters } from "@/features/academic/api/useAcademic";

export default function LecturerCoursesPage() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedSemester, setSelectedSemester] = useState<string>("ALL");

  const { data: semesterData } = useSemesters(0, 100);
  const { data: courseData, isLoading } = useLecturerCourses(page, 10, search, selectedSemester);

  const rawSemesters = semesterData?.content || [];
  const allSemesters = [...rawSemesters].sort((a, b) => {
    if (a.startDate && b.startDate) {
      return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
    }
    return (b.name || "").localeCompare(a.name || "");
  });

  const MAX_VISIBLE_SEMESTERS = 10;
  const recentSemesters = allSemesters.slice(0, MAX_VISIBLE_SEMESTERS);
  const olderSemesters = allSemesters.slice(MAX_VISIBLE_SEMESTERS);

  const selectedSemObj = allSemesters.find((s) => s.id === selectedSemester);
  const selectedOlderSem = olderSemesters.find((s) => s.id === selectedSemester);

  // Client-side fallback filter to guarantee matching semester courses if backend ignores query param
  const displayCourses = (courseData?.content || []).filter((crs) => {
    if (!selectedSemester || selectedSemester === "ALL") return true;
    if (crs.semesterId) {
      return crs.semesterId === selectedSemester;
    }
    if (crs.semesterName && selectedSemObj) {
      return (
        crs.semesterName.toLowerCase() === selectedSemObj.name.toLowerCase() ||
        crs.semesterName.toLowerCase().includes(selectedSemObj.code.toLowerCase())
      );
    }
    return true;
  });

  const handleSemesterChange = (val: string) => {
    setSelectedSemester(val);
    setPage(0);
  };

  return (
    <div className="p-6 md:p-8 w-full space-y-8 bg-slate-50/50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-50/90 via-indigo-50/80 to-blue-50/90 dark:from-slate-950 dark:via-blue-950/90 dark:to-slate-950 p-6 md:p-8 rounded-3xl text-slate-900 dark:text-white shadow-md shadow-blue-500/5 dark:shadow-xl dark:shadow-slate-900/10 border border-blue-100/80 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 text-xs font-bold uppercase tracking-widest bg-blue-100 dark:bg-blue-500/30 text-blue-700 dark:text-blue-300 rounded-full border border-blue-200 dark:border-blue-400/30 flex items-center gap-1.5 w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              Lecturer Portal
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Danh Sách Khóa Học Giảng Dạy
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-xl">
            Chọn khóa học để xem thông tin chi tiết, tải mẫu danh sách Roster (.xlsx) và quản lý nhóm sinh viên.
          </p>
        </div>
      </div>

      {/* Toolbar & Category Tabs Section */}
      <div className="space-y-4">
        {/* Search Bar & Total Count */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm môn học, lớp học..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-xs"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Tổng số khóa học:{" "}
            <span className="font-bold text-slate-900 dark:text-slate-100">
              {selectedSemester === "ALL" ? (courseData?.totalElements ?? 0) : displayCourses.length}
            </span>
          </div>
        </div>

        {/* Semester Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 scrollbar-none">
          <button
            onClick={() => handleSemesterChange("ALL")}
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
                onClick={() => handleSemesterChange(sem.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md shadow-blue-500/20 scale-[1.02]"
                    : "bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
              >
                <Calendar className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-blue-500"}`} />
                <span>{sem.name}</span>
                {sem.code && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${isActive ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"}`}>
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
                    onClick={() => handleSemesterChange(sem.id)}
                    className={`cursor-pointer text-xs font-medium flex items-center justify-between p-2.5 rounded-xl ${
                      selectedSemester === sem.id ? "bg-blue-50 dark:bg-blue-950/60 font-bold text-blue-600 dark:text-blue-400" : ""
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
      </div>

      {/* Courses Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-52 rounded-2xl bg-slate-200 dark:bg-slate-800/60 animate-pulse border border-slate-200 dark:border-slate-800" />
          ))}
        </div>
      ) : displayCourses.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
          <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">Không tìm thấy khóa học nào</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            Hiện tại bạn chưa được phân công hoặc chưa có dữ liệu khóa học tương ứng cho học kỳ này.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayCourses.map((crs) => (
              <Card
                key={crs.id}
                className="w-full max-w-[340px] group border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-md rounded-2xl transition-all duration-300 bg-white dark:bg-slate-900 overflow-hidden flex flex-col justify-between"
              >
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs border border-blue-100 dark:border-blue-800/40 group-hover:scale-105 transition-transform shrink-0">
                      <BookOpen className="w-4.5 h-4.5" />
                    </div>
                    <span className="px-3 py-1 text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-xl border border-indigo-200/80 dark:border-indigo-800/40">
                      {crs.classCode || "Lớp Học"}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                      {crs.subjectName || "Môn học chưa cập nhật"}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>Học kỳ: {crs.semesterName || "N/A"}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <School className="w-3.5 h-3.5 text-blue-500" />
                      Lớp: {crs.classCode || "N/A"}
                    </span>
                  </div>

                  <div className="pt-1">
                    <Link href={`/lecturer/roster/${crs.id}`}>
                      <Button className="w-full rounded-xl bg-slate-900 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold text-xs py-2.5 transition-all duration-200 group/btn flex items-center justify-center gap-2 cursor-pointer shadow-xs">
                        <span>Quản Lý Lớp Học</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {courseData && courseData.totalPages > 1 && (
            <div className="p-5 flex items-center justify-between border border-slate-200/80 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 transition-colors">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Trang <span className="font-bold text-slate-900 dark:text-slate-100">{(courseData.number ?? courseData.pageable?.pageNumber ?? page) + 1}</span> / {courseData.totalPages}
              </span>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Trước
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= courseData.totalPages - 1}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 hover:bg-slate-50 dark:hover:bg-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  Sau
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
