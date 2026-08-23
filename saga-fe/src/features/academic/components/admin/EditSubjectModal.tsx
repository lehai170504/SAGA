"use client";

import { useState, FormEvent, useEffect } from "react";
import { useUpdateSubject } from "@/features/academic/api/useAcademic";
import { Subject } from "@/features/academic/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Edit2, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface EditSubjectModalProps {
  subject: Subject | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const EditSubjectModal = ({
  subject,
  isOpen,
  onOpenChange,
}: EditSubjectModalProps) => {
  const [subjectCode, setSubjectCode] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const { mutateAsync: updateSubject, isPending } = useUpdateSubject();

  useEffect(() => {
    if (subject) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSubjectCode(subject.subjectCode || subject.code || "");
      setSubjectName(subject.subjectName || subject.name || "");
    }
  }, [subject]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!subject?.id) return;
    if (!subjectCode.trim() || !subjectName.trim()) {
      toast.error("Vui lòng nhập đầy đủ mã và tên môn học.");
      return;
    }

    try {
      await updateSubject({
        id: subject.id,
        payload: {
          subjectCode: subjectCode.trim(),
          subjectName: subjectName.trim(),
        },
      });

      toast.success(`Cập nhật môn học ${subjectName} thành công!`);
      onOpenChange(false);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg =
        apiErr?.response?.data?.message ||
        "Không thể cập nhật thông tin môn học. Vui lòng thử lại.";
      toast.error(msg);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[460px] p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl">
        <DialogHeader className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold border border-indigo-100 dark:border-indigo-800/40">
              <Edit2 className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-black text-slate-900 dark:text-white">
                Chỉnh Sửa Môn Học
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 dark:text-slate-400">
                Cập nhật mã môn học và tên môn học trong danh mục đào tạo.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Mã Môn Học <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="VD: PRN231..."
              value={subjectCode}
              onChange={(e) => setSubjectCode(e.target.value)}
              disabled={isPending}
              className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-indigo-500 font-mono font-bold uppercase"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Tên Môn Học <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="VD: Lập trình C#..."
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              disabled={isPending}
              className="w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-indigo-500 font-medium"
            />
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
              disabled={isPending || !subjectCode.trim() || !subjectName.trim()}
              className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 gap-2 cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang lưu...</span>
                </>
              ) : (
                <>
                  <Edit2 className="w-4 h-4" />
                  <span>Lưu Thay Đổi</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
