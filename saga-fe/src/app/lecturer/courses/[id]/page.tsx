"use client";

import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useImportRoster } from "@/features/academic/api/useLecturerAcademic";
import { toast } from "sonner";
import {
  Upload,
  Download,
  Users,
  Sparkles,
  FileSpreadsheet,
  ChevronLeft,
} from "lucide-react";

export default function LecturerCoursePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const { mutate: importRoster, isPending } = useImportRoster();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File quá lớn (giới hạn tối đa 5MB)");
        return;
      }
      importRoster(
        { courseId, file },
        {
          onSuccess: () => toast.success("Đã nhập Roster thành công!"),
          onError: (err: unknown) => {
            const apiErr = err as { response?: { data?: { message?: string } } };
            toast.error(apiErr?.response?.data?.message || "Lỗi khi tải danh sách danh sách Roster");
          },
        }
      );
    }
  };

  return (
    <div className="p-6 md:p-8 w-full space-y-8 bg-slate-50/50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
      {/* Back Button */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/lecturer/courses")}
          className="rounded-2xl border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold gap-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-900"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Quay lại Danh Sách Khóa Học</span>
        </Button>
      </div>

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
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Quản Lý Lớp Học & Nhóm Sinh Viên</h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-xl">Nhập danh sách sinh viên Roster (.xlsx) và phân chia nhóm đề tài tự động cho khóa học.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Import Roster Card */}
        <Card className="col-span-1 border border-slate-200/80 dark:border-slate-800 shadow-md shadow-blue-500/5 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <CardHeader className="relative z-10 pb-2">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-2 text-white">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <CardTitle className="text-xl text-white font-extrabold">Tải Lên Roster (.xlsx)</CardTitle>
            <CardDescription className="text-blue-100 text-xs">Upload file danh sách sinh viên để hệ thống tự tạo tài khoản và chia nhóm.</CardDescription>
          </CardHeader>

          <CardContent className="relative z-10 space-y-4 pt-4">
            <div className="border-2 border-dashed border-white/30 rounded-2xl p-6 text-center hover:border-white/60 transition-colors bg-white/5 backdrop-blur-xs">
              <input
                type="file"
                accept=".xlsx, .xls"
                onChange={handleFileUpload}
                disabled={isPending}
                id="roster-upload"
                className="hidden"
              />
              <label htmlFor="roster-upload" className="cursor-pointer flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                  <Upload className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-white">
                  {isPending ? "Đang xử lý..." : "Kéo thả hoặc Chọn file Excel"}
                </span>
                <span className="text-[11px] text-blue-100">Định dạng hỗ trợ: .xlsx (Tối đa 5MB)</span>
              </label>
            </div>

            <Button
              variant="outline"
              className="w-full bg-white text-blue-700 hover:bg-blue-50 border-none font-bold text-xs py-2.5 rounded-2xl cursor-pointer gap-2 shadow-sm"
              onClick={() => toast.info("Đang tải xuống file mẫu...")}
            >
              <Download className="w-4 h-4" />
              <span>Tải File Mẫu Excel (.xlsx)</span>
            </Button>
          </CardContent>
        </Card>

        {/* Group Section Placeholder */}
        <Card className="col-span-1 lg:col-span-2 border border-slate-200/80 dark:border-slate-800 shadow-md shadow-slate-200/50 dark:shadow-none rounded-3xl bg-white dark:bg-slate-900 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <CardTitle className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Danh Sách Nhóm Sinh Viên
              </CardTitle>
              <CardDescription className="text-xs text-slate-500 dark:text-slate-400">Các nhóm làm đề tài đã được sắp xếp trong khóa học.</CardDescription>
            </div>
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs rounded-full border border-slate-200 dark:border-slate-700">0 Nhóm</span>
          </CardHeader>

          <CardContent className="p-12 text-center flex flex-col items-center justify-center min-h-[280px]">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mb-3">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">Chưa có nhóm nào</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
              Vui lòng tải lên file Roster Excel (.xlsx) bên trái để hệ thống khởi tạo danh sách sinh viên và tạo nhóm làm đồ án.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
