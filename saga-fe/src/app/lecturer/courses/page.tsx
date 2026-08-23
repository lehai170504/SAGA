"use client";

import { useState, useMemo } from "react";
import { useSemesters } from "@/features/academic/api/useAcademic";
import { useLecturerCourses } from "@/features/academic/api/useLecturerAcademic";
import { Semester, Course } from "@/features/academic/types";
import { LecturerCourseCard } from "@/features/academic/components/lecturer/LecturerCourseCard";
import { SemesterCategoryTabs } from "@/features/academic/components/lecturer/SemesterCategoryTabs";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Search, BookOpen, X } from "lucide-react";

export default function LecturerCoursesPage() {
  const [selectedSemester, setSelectedSemester] = useState<string>("ALL");
  const [search, setSearch] = useState("");

  const { data: coursesData, isLoading: loadingCourses } = useLecturerCourses(
    0,
    100,
    search || undefined,
    selectedSemester === "ALL" ? undefined : selectedSemester
  );
  const { data: semesterData } = useSemesters(0, 100);

  const sortedSemesters = useMemo(() => {
    if (!semesterData?.content) return [];
    return [...semesterData.content].sort((a: Semester, b: Semester) => {
      if (!a.startDate) return 1;
      if (!b.startDate) return -1;
      return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
    });
  }, [semesterData]);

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
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Lớp Học Phụ Trách</h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-xl">Danh sách các lớp học được phân công giảng dạy theo từng học kỳ.</p>
        </div>
      </div>

      {/* Filter and Category Navigation */}
      <div className="space-y-4">
        {/* Search Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm môn học, mã lớp..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-xs"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
            Tổng cộng: <span className="font-bold text-slate-900 dark:text-slate-100">{coursesData?.content?.length || 0}</span> lớp học
          </div>
        </div>

        {/* Semester Category Tabs */}
        {sortedSemesters.length > 0 && (
          <SemesterCategoryTabs
            allSemesters={sortedSemesters}
            selectedSemester={selectedSemester}
            onSemesterChange={setSelectedSemester}
          />
        )}
      </div>

      {/* Courses Grid */}
      {loadingCourses ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-56 rounded-2xl bg-slate-200/60 dark:bg-slate-800/60 animate-pulse border border-slate-200/50 dark:border-slate-800"
            />
          ))}
        </div>
      ) : !coursesData?.content || coursesData.content.length === 0 ? (
        <Card className="border border-slate-200/80 dark:border-slate-800 shadow-md rounded-3xl p-12 text-center bg-white dark:bg-slate-900">
          <CardContent className="space-y-3 p-0">
            <div className="w-14 h-14 rounded-3xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700">
              <BookOpen className="w-7 h-7" />
            </div>
            <p className="text-base font-bold text-slate-800 dark:text-slate-200">Không tìm thấy lớp học nào</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm mx-auto">
              Không có dữ liệu khóa học tương ứng với bộ lọc học kỳ hoặc từ khóa tìm kiếm của bạn.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {coursesData.content.map((course: Course) => (
            <LecturerCourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
