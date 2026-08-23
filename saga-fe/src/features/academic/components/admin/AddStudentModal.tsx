"use client";

import { useState, FormEvent, useEffect } from "react";
import { useAddStudentToCourse } from "@/features/academic/api/useAcademic";
import { Course } from "@/features/academic/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { UserPlus, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";

interface AddStudentModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  course: Course | null;
}

export const AddStudentModal = ({
  isOpen,
  onOpenChange,
  course,
}: AddStudentModalProps) => {
  const [email, setEmail] = useState("");
  const { mutateAsync: addStudent, isPending } = useAddStudentToCourse();

  useEffect(() => {
    if (!isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmail("");
    }
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!course?.id) {
      toast.error("Không tìm thấy thông tin khóa học.");
      return;
    }

    if (!email.trim()) {
      toast.error("Vui lòng nhập địa chỉ email sinh viên.");
      return;
    }

    try {
      await addStudent({
        courseId: course.id,
        payload: { email: email.trim() },
      });

      toast.success(`Đã thêm sinh viên ${email} vào khóa học thành công!`);
      setEmail("");
      onOpenChange(false);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg =
        apiErr?.response?.data?.message ||
        "Không thể thêm sinh viên. Vui lòng kiểm tra lại email.";
      toast.error(msg);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px] p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl">
        <DialogHeader className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold border border-indigo-100 dark:border-indigo-800/40">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-black text-slate-900 dark:text-white">
                Thêm Sinh Viên Vào Khóa Học
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 dark:text-slate-400">
                {course?.subjectName || "Khóa học"} - Mã lớp:{" "}
                <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                  {course?.classCode || "N/A"}
                </span>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Email Sinh Viên <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                placeholder="Nhập email fpt.edu.vn sinh viên..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isPending}
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-mono"
              />
            </div>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">
              Hệ thống sẽ tìm kiếm tài khoản và ghi danh sinh viên này vào lớp.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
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
              disabled={isPending || !email.trim()}
              className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 gap-2 cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang xử lý...</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Thêm Sinh Viên</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
