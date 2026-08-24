"use client";

import { useDeleteSubject } from "@/features/academic/api/useAcademic";
import { Subject } from "@/features/academic/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trash2, Loader2, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

interface DeleteSubjectModalProps {
  subject: Subject | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const DeleteSubjectModal = ({
  subject,
  isOpen,
  onOpenChange,
}: DeleteSubjectModalProps) => {
  const { mutateAsync: deleteSubject, isPending } = useDeleteSubject();

  const handleDelete = async () => {
    if (!subject?.id) return;

    try {
      await deleteSubject(subject.id);
      toast.success(
        `Đã xóa môn học ${subject.subjectName || subject.name} thành công!`
      );
      onOpenChange(false);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg =
        apiErr?.response?.data?.message ||
        "Không thể xóa môn học này. Vui lòng kiểm tra liên kết dữ liệu.";
      toast.error(msg);
    }
  };

  const subjectTitle = subject?.subjectName || subject?.name || "Môn học";
  const subjectCode = subject?.subjectCode || subject?.code || "";

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px] p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl">
        <DialogHeader className="space-y-2 pb-2">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold border border-rose-100 dark:border-rose-800/40 mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <DialogTitle className="text-center text-lg font-black text-slate-900 dark:text-white">
            Xác Nhận Xóa Môn Học
          </DialogTitle>
          <DialogDescription className="text-center text-xs text-slate-500 dark:text-slate-400">
            Bạn có chắc chắn muốn xóa môn học{" "}
            <span className="font-bold text-slate-900 dark:text-slate-100">
              {subjectTitle} ({subjectCode})
            </span>{" "}
            không? Thao tác này không thể hoàn tác.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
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
            type="button"
            onClick={handleDelete}
            disabled={isPending}
            className="rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md shadow-rose-500/20 gap-2 cursor-pointer"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Đang xóa...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                <span>Xóa Môn Học</span>
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
