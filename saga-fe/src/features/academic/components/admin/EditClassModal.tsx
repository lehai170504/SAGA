"use client";

import { useState, FormEvent, useEffect } from "react";
import { useUpdateClass } from "@/features/academic/api/useAcademic";
import { AcademicClass } from "@/features/academic/types";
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

interface EditClassModalProps {
  cls: AcademicClass | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export const EditClassModal = ({
  cls,
  isOpen,
  onOpenChange,
}: EditClassModalProps) => {
  const [classCode, setClassCode] = useState("");
  const { mutateAsync: updateClass, isPending } = useUpdateClass();

  useEffect(() => {
    if (cls) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setClassCode(cls.classCode || "");
    }
  }, [cls]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!cls?.id) return;
    if (!classCode.trim()) {
      toast.error("Vui lòng nhập mã lớp học.");
      return;
    }

    try {
      await updateClass({
        id: cls.id,
        payload: { classCode: classCode.trim() },
      });

      toast.success(`Cập nhật mã lớp ${classCode} thành công!`);
      onOpenChange(false);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg =
        apiErr?.response?.data?.message ||
        "Không thể cập nhật thông tin lớp học. Vui lòng thử lại.";
      toast.error(msg);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px] p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl">
        <DialogHeader className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold border border-indigo-100 dark:border-indigo-800/40">
              <Edit2 className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-black text-slate-900 dark:text-white">
                Chỉnh Sửa Lớp Học
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 dark:text-slate-400">
                Thay đổi thông tin mã lớp học trong hệ thống.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Mã Lớp Học <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Nhập mã lớp..."
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              disabled={isPending}
              className="w-full px-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-mono font-bold uppercase"
            />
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
              disabled={isPending || !classCode.trim()}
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
