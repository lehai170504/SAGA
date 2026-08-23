"use client";

import { useState } from "react";
import { useClasses } from "@/features/academic/api/useAcademic";
import { AcademicClass } from "@/features/academic/types";
import { CreateClassModal } from "@/features/academic/components/admin/CreateClassModal";
import { EditClassModal } from "@/features/academic/components/admin/EditClassModal";
import { DeleteClassModal } from "@/features/academic/components/admin/DeleteClassModal";
import { AcademicClassCardGrid } from "@/features/academic/components/admin/AcademicClassCardGrid";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Plus, Search, X } from "lucide-react";

export default function ClassesAdminPage() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<AcademicClass | null>(null);
  const [deletingClass, setDeletingClass] = useState<AcademicClass | null>(null);

  const { data: classData, isLoading: loadingClasses } = useClasses(page, 15, search);

  return (
    <div className="p-6 md:p-8 w-full space-y-8 bg-slate-50/50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-50/90 via-blue-50/80 to-indigo-50/90 dark:from-slate-950 dark:via-indigo-950/90 dark:to-slate-950 p-6 md:p-8 rounded-3xl text-slate-900 dark:text-white shadow-md shadow-indigo-500/5 dark:shadow-xl dark:shadow-slate-900/10 border border-indigo-100/80 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-blue-500/10 dark:bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 text-xs font-bold uppercase tracking-widest bg-indigo-100 dark:bg-indigo-500/30 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-400/30 flex items-center gap-1.5 w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              Academic Master Data
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Quản Lý Lớp Học</h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-xl">Cấu hình danh sách các lớp học chính thức và mã lớp học trong toàn bộ hệ thống đào tạo.</p>
        </div>
      </div>

      {/* Main Container */}
      <Card className="border border-slate-200/80 dark:border-slate-800 shadow-md shadow-slate-200/40 dark:shadow-none rounded-3xl overflow-hidden bg-white dark:bg-slate-900 transition-colors">
        {/* Toolbar */}
        <div className="p-5 md:p-6 bg-slate-50/40 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo mã lớp học..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-2xl outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-xs"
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

          <div className="flex items-center gap-4">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Tổng cộng: <span className="font-bold text-slate-900 dark:text-slate-100">{classData?.totalElements ?? 0}</span> lớp học
            </div>

            <Button
              onClick={() => setIsCreateModalOpen(true)}
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 border border-white/20 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
              <span>Thêm Lớp Học Mới</span>
            </Button>
          </div>
        </div>

        <CardContent className="p-6 md:p-8">
          <AcademicClassCardGrid
            classData={classData}
            isLoading={loadingClasses}
            page={page}
            onPageChange={setPage}
            onEditClass={(cls) => setEditingClass(cls)}
            onDeleteClass={(cls) => setDeletingClass(cls)}
          />
        </CardContent>
      </Card>

      <CreateClassModal isOpen={isCreateModalOpen} onOpenChange={setIsCreateModalOpen} />
      <EditClassModal cls={editingClass} isOpen={!!editingClass} onOpenChange={(open) => !open && setEditingClass(null)} />
      <DeleteClassModal cls={deletingClass} isOpen={!!deletingClass} onOpenChange={(open) => !open && setDeletingClass(null)} />
    </div>
  );
}
