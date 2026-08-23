"use client";

import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import {
  useImportRoster,
  useDownloadRosterTemplate,
} from "@/features/academic/api/useAcademic";
import { Course } from "@/features/academic/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileUp, FileSpreadsheet, Download, Loader2, CheckCircle2, AlertCircle, X } from "lucide-react";
import { toast } from "sonner";

interface ImportRosterModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  course: Course | null;
}

export const ImportRosterModal = ({
  isOpen,
  onOpenChange,
  course,
}: ImportRosterModalProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const { mutateAsync: importRoster, isPending } = useImportRoster();
  const { mutateAsync: downloadTemplate } = useDownloadRosterTemplate();

  useEffect(() => {
    if (!isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFile(null);
    }
  }, [isOpen]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      const ext = selected.name.split(".").pop()?.toLowerCase();
      if (ext !== "xlsx" && ext !== "xls") {
        toast.error("Vui lòng chỉ chọn tập tin định dạng Excel (.xlsx, .xls)");
        return;
      }
      setFile(selected);
    }
  };

  const handleDownloadTemplate = async () => {
    if (!course?.id) return;
    try {
      setIsDownloading(true);
      await downloadTemplate(course.id);
      toast.success("Đã tải xuống file mẫu danh sách sinh viên!");
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg = apiErr?.response?.data?.message || "Không thể tải file mẫu. Vui lòng thử lại.";
      toast.error(msg);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!course?.id) {
      toast.error("Không tìm thấy thông tin khóa học.");
      return;
    }

    if (!file) {
      toast.error("Vui lòng chọn tập tin Excel danh sách sinh viên.");
      return;
    }

    try {
      await importRoster({
        courseId: course.id,
        file,
      });

      toast.success(`Đã tải lên và nhập danh sách sinh viên cho khóa học thành công!`);
      setFile(null);
      onOpenChange(false);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg =
        apiErr?.response?.data?.message ||
        "Đã xảy ra lỗi trong quá trình xử lý file Excel. Vui lòng kiểm tra định dạng dữ liệu.";
      toast.error(msg);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl">
        <DialogHeader className="space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold border border-teal-100 dark:border-teal-800/40">
              <FileUp className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-black text-slate-900 dark:text-white">
                Import Danh Sách Sinh Viên
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 dark:text-slate-400">
                {course?.subjectName || "Khóa học"} - Mã lớp:{" "}
                <span className="font-bold text-teal-600 dark:text-teal-400 font-mono">
                  {course?.classCode || "N/A"}
                </span>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-4">
          {/* Download Template Banner */}
          <div className="p-3.5 rounded-2xl bg-teal-50/60 dark:bg-teal-950/40 border border-teal-200/60 dark:border-teal-800/40 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FileSpreadsheet className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Tải Mẫu Excel Roster Standard
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Tải file mẫu định dạng (.xlsx) để nhập đúng cột dữ liệu.
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownloadTemplate}
              disabled={isDownloading}
              className="rounded-xl border-teal-300 dark:border-teal-700 text-teal-700 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/60 text-xs font-bold gap-1.5 shrink-0 cursor-pointer"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>Tải Mẫu</span>
            </Button>
          </div>

          {/* Upload Dropzone Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Tập Tin Danh Sách Excel (.xlsx, .xls) <span className="text-rose-500">*</span>
            </label>

            <div className="relative border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-6 text-center hover:border-teal-500 transition-colors bg-slate-50/50 dark:bg-slate-800/40 group">
              <input
                type="file"
                accept=".xlsx, .xls"
                onChange={handleFileChange}
                disabled={isPending}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />

              {file ? (
                <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800 border border-teal-200 dark:border-teal-800 text-left">
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0" />
                    <div className="truncate">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {file.name}
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFile(null);
                    }}
                    className="p-1 text-slate-400 hover:text-rose-500 transition-colors z-20"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="space-y-2 pointer-events-none">
                  <div className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-900/60 text-teal-600 dark:text-teal-400 flex items-center justify-center mx-auto transition-transform group-hover:scale-110">
                    <FileUp className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Kéo thả tập tin Excel vào đây hoặc <span className="text-teal-600 dark:text-teal-400 underline">chọn từ máy tính</span>
                  </p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    Hỗ trợ file định dạng .xlsx hoặc .xls (Tối đa 10MB)
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 text-[11px] text-amber-800 dark:text-amber-300">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              Lưu ý: Quá trình import sẽ cập nhật trực tiếp danh sách sinh viên ghi danh trong hệ thống cho khóa học này.
            </span>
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
              disabled={isPending || !file}
              className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-500/20 gap-2 cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang tải lên...</span>
                </>
              ) : (
                <>
                  <FileUp className="w-4 h-4" />
                  <span>Bắt Đầu Import</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
