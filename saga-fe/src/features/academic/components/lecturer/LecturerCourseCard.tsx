"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, School, ArrowRight } from "lucide-react";
import { Course } from "@/features/academic/types";

export function LecturerCourseCard({ course }: { course: Course }) {
  return (
    <Card
      className="w-full max-w-[340px] group border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-md rounded-2xl transition-all duration-300 bg-white dark:bg-slate-900 overflow-hidden flex flex-col justify-between"
    >
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs border border-blue-100 dark:border-blue-800/40 group-hover:scale-105 transition-transform shrink-0">
            <BookOpen className="w-4.5 h-4.5" />
          </div>
          <span className="px-3 py-1 text-xs font-mono font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-xl border border-indigo-200/80 dark:border-indigo-800/40">
            {course.classCode || "Lớp Học"}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
            {course.subjectName || "Môn học chưa cập nhật"}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Học kỳ: {course.semesterName || "N/A"}</span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5 font-semibold">
            <School className="w-3.5 h-3.5 text-blue-500" />
            Lớp: {course.classCode || "N/A"}
          </span>
        </div>

        <div className="pt-1">
          <Link href={`/lecturer/roster/${course.id}`}>
            <Button className="w-full rounded-xl bg-slate-900 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold text-xs py-2.5 transition-all duration-200 group/btn flex items-center justify-center gap-2 cursor-pointer shadow-xs">
              <span>Quản Lý Lớp Học</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
