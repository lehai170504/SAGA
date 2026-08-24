"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Users,
  Search,
  FileSpreadsheet,
  FileUp,
  Download,
  ChevronLeft,
  ChevronRight,
  School,
  Calendar,
  Loader2,
  ChevronDown,
  X,
} from "lucide-react";
import {
  useLecturerCourses,
  useCourseTeams,
  useImportTeams,
  useDownloadTeamGroupingTemplate,
} from "@/features/academic/api/useLecturerAcademic";
import { ExpandableTeamCard } from "@/features/academic/components/lecturer/ExpandableTeamCard";
import { LecturerCourseStudentsSection } from "@/features/academic/components/lecturer/LecturerCourseStudentsSection";
import { toast } from "sonner";

export default function LecturerRosterPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  const [teamSearchQuery, setTeamSearchQuery] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courseId || "");
  const [isUploadingOpen, setIsUploadingOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const [teamPage, setTeamPage] = useState(0);

  const { data: coursesData, isLoading: loadingCourses } = useLecturerCourses();
  const { mutateAsync: importTeams, isPending: isImporting } = useImportTeams();
  const { mutateAsync: downloadTeamTemplate } = useDownloadTeamGroupingTemplate();

  const coursesList = useMemo(() => coursesData?.content || [], [coursesData]);

  useEffect(() => {
    if (courseId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedCourseId(courseId);
    } else if (coursesList.length > 0 && !selectedCourseId) {
      setSelectedCourseId(coursesList[0].id);
    }
  }, [courseId, coursesList, selectedCourseId]);

  const currentCourse = coursesList.find((c) => c.id === selectedCourseId);

  const { data: teamsData, isLoading: loadingTeams } = useCourseTeams(
    selectedCourseId,
    teamPage,
    12,
    teamSearchQuery
  );

  const handleCourseChange = (newCourseId: string) => {
    setSelectedCourseId(newCourseId);
    setTeamPage(0);
    router.push(`/lecturer/roster/${newCourseId}`);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File quá lớn (giới hạn tối đa 5MB).");
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleDownloadTemplate = async () => {
    if (!courseId) return;
    try {
      setIsDownloading(true);
      await downloadTeamTemplate(courseId);
      toast.success("Tải mẫu Excel chia nhóm thành công!");
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg = apiErr?.response?.data?.message || "Lỗi khi tải xuống file mẫu chia nhóm.";
      toast.error(msg);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      toast.error("Vui lòng chọn file Excel danh sách chia nhóm.");
      return;
    }

    try {
      await importTeams({ courseId, file: selectedFile });
      toast.success("Đã nhập danh sách chia nhóm sinh viên thành công!");
      setSelectedFile(null);
      setIsUploadingOpen(false);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      const msg = apiErr?.response?.data?.message || "Lỗi khi import danh sách chia nhóm";
      toast.error(msg);
    }
  };

  return (
    <div className="p-6 md:p-8 w-full space-y-8 bg-slate-50/50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
      {/* Back Button & Header Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => router.push("/lecturer/courses")}
          className="rounded-2xl border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer font-bold text-xs gap-1.5 shadow-2xs"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Quay lại danh sách Khóa học</span>
        </Button>
      </div>

      {/* Hero Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 md:p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-blue-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-blue-300" />
            <span>Quản Lý Nhóm & Sinh Viên Roster</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
            {currentCourse ? (
              <span>
                {currentCourse.courseCode || currentCourse.subjectName}
                {currentCourse.classCode && (
                  <span className="text-blue-300 font-bold ml-2">
                    - Lớp {currentCourse.classCode}
                  </span>
                )}
              </span>
            ) : (
              "Chi Tiết Roster Khóa Học"
            )}
          </h1>

          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            Giám sát danh sách sinh viên ghi danh, quản lý chia nhóm dự án và nhập danh sách nhóm từ file Excel chuẩn.
          </p>

          {currentCourse && (
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-medium text-slate-300">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/10 border border-white/10">
                <School className="w-3.5 h-3.5 text-blue-300" />
                Môn: {currentCourse.subjectName || currentCourse.courseCode}
              </span>
              {currentCourse.semesterName && (
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/10 border border-white/10">
                  <Calendar className="w-3.5 h-3.5 text-indigo-300" />
                  Kỳ: {currentCourse.semesterName}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 relative z-10 shrink-0">
          {/* Course Switcher Selector */}
          {coursesList.length > 0 && (
            <div className="relative">
              <select
                value={selectedCourseId}
                onChange={(e) => handleCourseChange(e.target.value)}
                disabled={loadingCourses}
                className="w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-white font-bold text-xs focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer appearance-none pr-9 transition-all"
              >
                {coursesList.map((c) => (
                  <option key={c.id} value={c.id} className="bg-slate-900 text-white font-medium text-xs">
                    {c.courseCode || c.subjectName} {c.classCode ? `(${c.classCode})` : ""}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/70">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          )}

          {/* Grouping Excel Template Download Button */}
          <Button
            type="button"
            onClick={handleDownloadTemplate}
            disabled={isDownloading}
            className="rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs cursor-pointer shadow-md gap-2"
          >
            {isDownloading ? (
              <Loader2 className="w-4 h-4 animate-spin text-blue-200" />
            ) : (
              <Download className="w-4 h-4 text-emerald-300" />
            )}
            <span>Tải Mẫu Chia Nhóm</span>
          </Button>

          {/* Import Grouping Modal Toggle */}
          <Button
            type="button"
            onClick={() => setIsUploadingOpen((prev) => !prev)}
            className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs cursor-pointer shadow-lg shadow-blue-500/25 gap-2"
          >
            <FileUp className="w-4 h-4" />
            <span>Import Nhóm từ Excel</span>
          </Button>
        </div>
      </div>

      {/* Expandable Import Grouping Dialog Panel */}
      {isUploadingOpen && (
        <Card className="border border-blue-200 dark:border-blue-900/60 shadow-xl rounded-3xl bg-blue-50/50 dark:bg-slate-900 transition-all animate-in fade-in-50 duration-200">
          <CardContent className="p-6">
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div className="flex items-center justify-between border-b border-blue-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-md">
                    <FileSpreadsheet className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      Nhập Danh Sách Chia Nhóm (Excel)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Tải file Excel chia nhóm theo đúng cấu trúc để tự động phân lớp sinh viên thành các dự án.
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsUploadingOpen(false)}
                  className="h-8 w-8 p-0 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Chọn File Excel (.xlsx, .xls) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={handleFileChange}
                    className="w-full text-xs text-slate-500 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-2xl file:border-0 file:text-xs file:font-bold file:bg-blue-100 file:text-blue-700 dark:file:bg-blue-950 dark:file:text-blue-300 hover:file:bg-blue-200 dark:hover:file:bg-blue-900 cursor-pointer"
                  />
                  {selectedFile && (
                    <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      ✓ Đã chọn: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                    </p>
                  )}
                </div>

                <div className="flex items-end justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsUploadingOpen(false)}
                    className="rounded-2xl text-xs font-bold border-slate-200 dark:border-slate-700 cursor-pointer"
                  >
                    Hủy Bỏ
                  </Button>
                  <Button
                    type="submit"
                    disabled={isImporting || !selectedFile}
                    className="rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer shadow-md gap-2"
                  >
                    {isImporting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Đang xử lý import...</span>
                      </>
                    ) : (
                      <>
                        <FileUp className="w-4 h-4" />
                        <span>Tải Lên & Chia Nhóm</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Main Roster Section Layout */}
      <div className="space-y-8">
        {/* Section 1: Registered Course Students List */}
        <LecturerCourseStudentsSection courseId={selectedCourseId} />

        {/* Section 2: Team Grouping Accordion List */}
        <Card className="border border-slate-200/80 dark:border-slate-800 shadow-md rounded-3xl bg-white dark:bg-slate-900 transition-colors">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-4 p-6">
            <div>
              <CardTitle className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Danh Sách Nhóm Dự Án ({teamsData?.totalElements ?? 0})
              </CardTitle>
              <CardDescription className="text-xs text-slate-500 dark:text-slate-400">
                Bấm vào từng thẻ nhóm bên dưới để mở rộng danh sách thành viên, công việc Jira và lịch sử Git Commits.
              </CardDescription>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-56">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm nhóm dự án..."
                  value={teamSearchQuery}
                  onChange={(e) => {
                    setTeamSearchQuery(e.target.value);
                    setTeamPage(0);
                  }}
                  className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-blue-500"
                />
                {teamSearchQuery && (
                  <button
                    onClick={() => setTeamSearchQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6">
            {loadingTeams ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
                ))}
              </div>
            ) : !teamsData?.content || teamsData.content.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400 dark:text-slate-500 font-medium">
                Chưa có nhóm dự án nào được tạo trong khóa học này.
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {teamsData.content.map((team) => (
                    <ExpandableTeamCard
                      key={team.id}
                      courseId={selectedCourseId}
                      team={team}
                    />
                  ))}
                </div>

                {/* Teams Pagination */}
                {teamsData.totalPages > 1 && (
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">
                      Trang{" "}
                      <span className="font-bold text-slate-900 dark:text-slate-100">
                        {(teamsData.number ?? teamsData.pageable?.pageNumber ?? teamPage) + 1}
                      </span>{" "}
                      / {teamsData.totalPages}
                    </span>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={teamPage === 0}
                        onClick={() => setTeamPage((p) => Math.max(0, p - 1))}
                        className="h-7 text-xs cursor-pointer font-medium"
                      >
                        <ChevronLeft className="w-3.5 h-3.5 mr-1" />
                        Trước
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        disabled={teamPage >= teamsData.totalPages - 1}
                        onClick={() => setTeamPage((p) => p + 1)}
                        className="h-7 text-xs cursor-pointer font-medium"
                      >
                        Sau
                        <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
