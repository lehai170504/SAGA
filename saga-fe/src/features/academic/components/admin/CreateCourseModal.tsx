"use client";

import { useState, FormEvent, useEffect } from "react";
import {
  useCreateCourse,
  useSemesters,
  useSubjects,
  useClasses,
} from "@/features/academic/api/useAcademic";
import { useAllLecturers } from "@/features/users/api/useUserAdmin";
import { UserItem } from "@/features/users/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Layers, Loader2, Calendar, BookOpen, School, UserCheck } from "lucide-react";
import { toast } from "sonner";

interface CreateCourseModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateCourseModal = ({
  isOpen,
  onOpenChange,
}: CreateCourseModalProps) => {
  const [semesterId, setSemesterId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [classId, setClassId] = useState("");
  const [instructorId, setInstructorId] = useState("");

  const { data: semesterData } = useSemesters(0, 100);
  const { data: subjectData } = useSubjects(0, 100);
  const { data: classData } = useClasses(0, 100);
  const { data: lecturerData } = useAllLecturers();

  const { mutateAsync: createCourse, isPending } = useCreateCourse();

  useEffect(() => {
    if (!isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSemesterId("");
      setSubjectId("");
      setClassId("");
      setInstructorId("");
    }
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!semesterId || !subjectId || !classId || !instructorId) {
      toast.error("Vui lòng chọn đầy đủ thông tin cho khóa học.");
      return;
    }

    try {
      await createCourse({
        semesterId,
        subjectId,
        classId,
        instructorId,
      });

      toast.success("Đã phân công khởi tạo khóa học mới thành công!");
      onOpenChange(false);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg =
        apiErr?.response?.data?.message ||
        "Không thể khởi tạo khóa học. Vui lòng kiểm tra lại.";
      toast.error(msg);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl">
        <DialogHeader className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold border border-indigo-100 dark:border-indigo-800/40">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-black text-slate-900 dark:text-white">
                Thêm Khóa Học Mới
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 dark:text-slate-400">
                Phân công môn học, lớp học và giảng viên phụ trách cho học kỳ.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {/* Select Semester */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              Học Kỳ <span className="text-rose-500">*</span>
            </label>
            <select
              value={semesterId}
              onChange={(e) => setSemesterId(e.target.value)}
              disabled={isPending}
              className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-indigo-500 font-medium"
            >
              <option value="">-- Chọn học kỳ --</option>
              {semesterData?.content.map((sem) => (
                <option key={sem.id} value={sem.id}>
                  {sem.name} ({sem.code})
                </option>
              ))}
            </select>
          </div>

          {/* Select Subject */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
              Môn Học <span className="text-rose-500">*</span>
            </label>
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              disabled={isPending}
              className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-indigo-500 font-medium"
            >
              <option value="">-- Chọn môn học --</option>
              {subjectData?.content.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.subjectName || sub.name} ({sub.subjectCode || sub.code})
                </option>
              ))}
            </select>
          </div>

          {/* Select Class */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <School className="w-3.5 h-3.5 text-indigo-500" />
              Lớp Học <span className="text-rose-500">*</span>
            </label>
            <select
              value={classId}
              onChange={(e) => setClassId(e.target.value)}
              disabled={isPending}
              className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-indigo-500 font-mono font-bold"
            >
              <option value="">-- Chọn lớp học --</option>
              {classData?.content.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.classCode}
                </option>
              ))}
            </select>
          </div>

          {/* Select Instructor/Lecturer */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-indigo-500" />
              Giảng Viên Phụ Trách <span className="text-rose-500">*</span>
            </label>
            <select
              value={instructorId}
              onChange={(e) => setInstructorId(e.target.value)}
              disabled={isPending}
              className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-indigo-500 font-medium"
            >
              <option value="">-- Chọn giảng viên --</option>
              {lecturerData?.map((lec: UserItem) => (
                <option key={lec.id} value={lec.id}>
                  {lec.name} ({lec.email})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
              className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Hủy Bỏ
            </Button>
            <Button
              type="submit"
              disabled={
                isPending || !semesterId || !subjectId || !classId || !instructorId
              }
              className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 gap-2 cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang khởi tạo...</span>
                </>
              ) : (
                <>
                  <Layers className="w-4 h-4" />
                  <span>Tạo Khóa Học</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
