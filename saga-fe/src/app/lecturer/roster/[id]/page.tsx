"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
  Crown,
  GraduationCap,
  X,
} from "lucide-react";
import {
  useLecturerCourses,
  useCourseTeams,
  useImportTeams,
  useDownloadTeamGroupingTemplate,
  useTeamDetails,
  useLecturerCourseStudents,
} from "@/features/academic/api/useLecturerAcademic";
import { CourseTeam } from "@/features/academic/types";
import { toast } from "sonner";

function TeamCardAccordionItem({
  courseId,
  team,
}: {
  courseId: string;
  team: CourseTeam;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const { data: teamDetails, isLoading } = useTeamDetails(courseId, team.id, isExpanded);

  const teamDisplayName = team.name
    ? team.name.toLowerCase().startsWith("nhóm")
      ? team.name
      : `Nhóm ${team.name}`
    : "Nhóm chưa đặt tên";

  return (
    <div
      className={`rounded-2xl transition-all duration-300 border ${isExpanded
          ? "col-span-2 sm:col-span-3 bg-white dark:bg-slate-950 border-blue-500/50 shadow-md p-4 space-y-4"
          : "col-span-1 bg-slate-50/80 dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/60 hover:border-blue-500/50 p-3.5 flex flex-col justify-between shadow-2xs cursor-pointer"
        }`}
    >
      {/* Header / Clickable Area */}
      <div
        onClick={() => setIsExpanded((prev) => !prev)}
        className="flex items-center justify-between w-full cursor-pointer group"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-transform group-hover:scale-105 ${isExpanded
                ? "bg-blue-600 dark:bg-blue-500 text-white shadow-md shadow-blue-500/20"
                : "bg-blue-600 dark:bg-blue-500 text-white shadow-xs"
              }`}
          >
            <Users className="w-4 h-4" />
          </div>
          <p className="text-sm font-extrabold text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {teamDisplayName}
          </p>
        </div>

        <button
          type="button"
          className="w-6 h-6 rounded-md bg-slate-200/60 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-transform shrink-0"
        >
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? "rotate-180 text-blue-600 dark:text-blue-400" : ""
              }`}
          />
        </button>
      </div>

      {/* Expanded Content (Naturally pushes other elements down in standard block flow) */}
      {isExpanded && (
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
          {isLoading ? (
            <div className="space-y-2 py-2">
              <div className="h-4 w-36 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-md" />
              <div className="h-12 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
            </div>
          ) : !teamDetails ? (
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              Chưa có dữ liệu thành viên trong nhóm này.
            </p>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold">
                <span>
                  Danh sách thành viên ({teamDetails.members?.length || 0}):
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {teamDetails.members?.map((mem) => {
                  const isLeader = teamDetails.leaderId === mem.id;
                  return (
                    <div
                      key={mem.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${isLeader
                          ? "bg-blue-50/70 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800/60"
                          : "bg-slate-50 dark:bg-slate-900 border-slate-200/60 dark:border-slate-800/60"
                        }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {mem.picture ? (
                          <img
                            src={mem.picture}
                            alt={mem.name}
                            className="w-8 h-8 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0">
                            {mem.name?.charAt(0)?.toUpperCase() || "S"}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                              {mem.name || "N/A"}
                            </span>
                            {isLeader && (
                              <span className="px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider bg-amber-500 text-white rounded-md flex items-center gap-1 shrink-0">
                                <Crown className="w-2.5 h-2.5" />
                                Leader
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate">
                            {mem.email}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <span
                          className={`px-2 py-0.5 font-bold rounded-md text-[10px] border ${mem.status?.toUpperCase() === "INACTIVE"
                              ? "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200/60 dark:border-rose-800/40"
                              : mem.status?.toUpperCase() === "PENDING"
                                ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/60 dark:border-amber-800/40"
                                : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800/40"
                            }`}
                        >
                          {mem.status?.toUpperCase() === "INACTIVE"
                            ? "Ngưng hoạt động"
                            : mem.status?.toUpperCase() === "PENDING"
                              ? "Chờ xử lý"
                              : "Hoạt động"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function LecturerCourseStudentsSection({ courseId }: { courseId: string }) {
  const [studentPage, setStudentPage] = useState(0);
  const [studentSearch, setStudentSearch] = useState("");

  const { data: studentData, isLoading } = useLecturerCourseStudents(
    courseId,
    studentPage,
    10,
    studentSearch
  );

  return (
    <Card className="border border-slate-200/80 dark:border-slate-800 shadow-md rounded-3xl bg-white dark:bg-slate-900 transition-colors overflow-hidden">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-4 p-6">
        <div>
          <CardTitle className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Danh Sách Sinh Viên Trong Khóa Học
          </CardTitle>
          <CardDescription className="text-xs text-slate-500 dark:text-slate-400">
            Danh sách tất cả sinh viên đã ghi danh tham gia lớp học này.
          </CardDescription>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-56">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm sinh viên, email..."
              value={studentSearch}
              onChange={(e) => {
                setStudentSearch(e.target.value);
                setStudentPage(0);
              }}
              className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-blue-500"
            />
            {studentSearch && (
              <button
                onClick={() => setStudentSearch("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold text-xs rounded-full border border-blue-100 dark:border-blue-800/40 shrink-0">
            {studentData?.totalElements ?? 0} Sinh viên
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-12 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : !studentData?.content || studentData.content.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 dark:text-slate-500 font-medium">
            Chưa có dữ liệu sinh viên trong danh sách khóa học này.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <TableRow className="hover:bg-transparent border-b border-slate-100 dark:border-slate-800">
                  <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pl-6 py-3.5">
                    Sinh Viên
                  </TableHead>
                  <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-3.5">
                    Email
                  </TableHead>
                  <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider py-3.5">
                    Vai Trò
                  </TableHead>
                  <TableHead className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pr-6 py-3.5 text-right">
                    Trạng Thái
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentData.content.map((stu) => (
                  <TableRow
                    key={stu.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-all border-b border-slate-100/60 dark:border-slate-800/60"
                  >
                    <TableCell className="pl-6 py-3.5">
                      <div className="flex items-center gap-3">
                        {stu.picture ? (
                          <img
                            src={stu.picture}
                            alt={stu.name}
                            className="w-8 h-8 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs shrink-0">
                            {stu.name?.charAt(0)?.toUpperCase() || "S"}
                          </div>
                        )}
                        <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                          {stu.name || "N/A"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3.5 text-xs text-slate-600 dark:text-slate-400 font-mono">
                      {stu.email}
                    </TableCell>
                    <TableCell className="py-3.5 text-xs">
                      <span className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold rounded-lg text-[10px] border border-blue-200/60 dark:border-blue-800/40">
                        {stu.role?.toUpperCase() === "STUDENT"
                          ? "Sinh Viên"
                          : stu.role?.toUpperCase() === "LECTURER"
                            ? "Giảng Viên"
                            : stu.role?.toUpperCase() === "ADMIN"
                              ? "Quản Trị Viên"
                              : stu.role || "Sinh Viên"}
                      </span>
                    </TableCell>
                    <TableCell className="pr-6 py-3.5 text-right text-xs">
                      <span
                        className={`px-2.5 py-1 font-bold rounded-lg text-[10px] border ${stu.status?.toUpperCase() === "INACTIVE"
                            ? "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200/60 dark:border-rose-800/40"
                            : stu.status?.toUpperCase() === "PENDING"
                              ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/60 dark:border-amber-800/40"
                              : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800/40"
                          }`}
                      >
                        {stu.status?.toUpperCase() === "INACTIVE"
                          ? "Ngưng hoạt động"
                          : stu.status?.toUpperCase() === "PENDING"
                            ? "Chờ xử lý"
                            : "Hoạt động"}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>

      {/* Pagination */}
      {studentData && studentData.totalPages > 1 && (
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Trang{" "}
            <span className="font-bold text-slate-900 dark:text-slate-100">
              {(studentData.number ?? studentData.pageable?.pageNumber ?? studentPage) + 1}
            </span>{" "}
            / {studentData.totalPages}
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={studentPage === 0}
              onClick={() => setStudentPage((p) => Math.max(0, p - 1))}
              className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Trước
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={studentPage >= studentData.totalPages - 1}
              onClick={() => setStudentPage((p) => p + 1)}
              className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 cursor-pointer"
            >
              Sau
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

export default function LecturerRosterDetailPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [teamPage, setTeamPage] = useState(0);
  const [teamSearch, setTeamSearch] = useState("");

  const { data: courseData } = useLecturerCourses(0, 100);
  const { data: teamData, isLoading: loadingTeams } = useCourseTeams(courseId, teamPage, 10, teamSearch);
  const { mutateAsync: importTeams, isPending: isImportingTeams } = useImportTeams();
  const { mutateAsync: downloadTeamTemplate } = useDownloadTeamGroupingTemplate();

  const currentCourse = courseData?.content?.find((c) => c.id === courseId);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const ext = file.name.split(".").pop()?.toLowerCase();
      if (ext !== "xlsx" && ext !== "xls") {
        toast.error("Vui lòng chọn file định dạng Excel (.xlsx hoặc .xls).");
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
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Lỗi khi tải xuống file mẫu chia nhóm.";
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
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Lỗi khi import danh sách chia nhóm";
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

        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 text-xs font-bold uppercase tracking-widest bg-blue-100 dark:bg-blue-500/30 text-blue-700 dark:text-blue-300 rounded-full border border-blue-200 dark:border-blue-400/30 flex items-center gap-1.5 w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              Lecturer Portal
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {currentCourse?.subjectName ? `[${currentCourse.classCode || "Lớp"}] ${currentCourse.subjectName}` : "Chi Tiết Roster & Chia Nhóm Khóa Học"}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1.5">
              <School className="w-3.5 h-3.5 text-blue-500" />
              Mã Lớp: <strong className="font-bold text-slate-900 dark:text-white">{currentCourse?.classCode || "N/A"}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              Học Kỳ: <strong className="font-bold text-slate-900 dark:text-white">{currentCourse?.semesterName || "N/A"}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Action Toolbar Below Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 md:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-100 dark:border-emerald-800/40 shrink-0">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Mẫu File Chia Nhóm</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Tải file Excel mẫu (.xlsx) chuẩn định dạng để thực hiện chia nhóm sinh viên.</p>
          </div>
        </div>

        <Button
          type="button"
          onClick={handleDownloadTemplate}
          disabled={isDownloading}
          className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shrink-0 gap-2 cursor-pointer shadow-md shadow-emerald-600/20 transition-all duration-200 disabled:opacity-50"
        >
          {isDownloading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>Tải Mẫu Chia Nhóm (.xlsx)</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Import Team Grouping Card Connected to POST /api/v1/courses/{courseId}/import-teams */}
        <Card className="col-span-1 border border-slate-200/80 dark:border-slate-800 shadow-md shadow-blue-500/5 rounded-3xl bg-white dark:bg-slate-900 overflow-hidden relative transition-colors">
          <CardHeader className="pb-2 space-y-1">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-1 border border-blue-100 dark:border-blue-800/40">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <CardTitle className="text-lg font-extrabold text-slate-900 dark:text-white">
              Tải Lên File Chia Nhóm (.xlsx)
            </CardTitle>
            <CardDescription className="text-xs text-slate-500 dark:text-slate-400">
              Upload file Excel đã điền thông tin nhóm để phân chia danh sách nhóm sinh viên.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 pt-2">
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              {!selectedFile ? (
                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 rounded-3xl cursor-pointer bg-slate-50/50 dark:bg-slate-800/50 hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition-all duration-200 group">
                  <div className="flex flex-col items-center justify-center p-4 text-center">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-800/40 mb-2 group-hover:scale-110 transition-transform">
                      <FileUp className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      Nhấp chọn file Excel Chia Nhóm
                    </p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                      .xlsx, .xls (Tối đa 10MB)
                    </p>
                  </div>
                  <input
                    type="file"
                    accept=".xlsx, .xls"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileSpreadsheet className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {selectedFile.name}
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        {(selectedFile.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedFile(null)}
                    className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 p-1.5 h-auto cursor-pointer"
                  >
                    Đổi
                  </Button>
                </div>
              )}

              <Button
                type="submit"
                disabled={isImportingTeams || !selectedFile}
                className="w-full py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-500/25 transition-all duration-200 cursor-pointer gap-2 disabled:opacity-50"
              >
                {isImportingTeams ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Đang Import Chia Nhóm...</span>
                  </>
                ) : (
                  <>
                    <FileUp className="w-4 h-4" />
                    <span>Xác Nhận Import Chia Nhóm</span>
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Group Section Connected to GET /api/v1/lecturer/courses/{courseId}/teams */}
        <Card className="col-span-1 lg:col-span-2 border border-slate-200/80 dark:border-slate-800 shadow-md rounded-3xl bg-white dark:bg-slate-900 transition-colors flex flex-col justify-between">
          <div>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-4">
              <div>
                <CardTitle className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Danh Sách Nhóm Sinh Viên
                </CardTitle>
                <CardDescription className="text-xs text-slate-500 dark:text-slate-400">
                  Các nhóm sinh viên làm đồ án / bài tập trong khóa học này.
                </CardDescription>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative w-48">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Tìm tên nhóm..."
                    value={teamSearch}
                    onChange={(e) => {
                      setTeamSearch(e.target.value);
                      setTeamPage(0);
                    }}
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl outline-none focus:border-blue-500"
                  />
                  {teamSearch && (
                    <button
                      onClick={() => setTeamSearch("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold text-xs rounded-full border border-blue-100 dark:border-blue-800/40 shrink-0">
                  {teamData?.totalElements ?? 0} Nhóm
                </span>
              </div>
            </CardHeader>

            <CardContent className="p-6">
              {loadingTeams ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
                  ))}
                </div>
              ) : !teamData?.content || teamData.content.length === 0 ? (
                <div className="text-center py-12 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mb-3">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">Chưa có nhóm nào</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                    Vui lòng tải lên file Excel chia nhóm bên trái để phân chia danh sách nhóm sinh viên.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {teamData.content.map((team) => (
                    <TeamCardAccordionItem
                      key={team.id}
                      courseId={courseId}
                      team={team}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </div>

          {/* Pagination for Teams */}
          {teamData && teamData.totalPages > 1 && (
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Trang <span className="font-bold text-slate-900 dark:text-slate-100">{(teamData.number ?? teamData.pageable?.pageNumber ?? teamPage) + 1}</span> / {teamData.totalPages}
              </span>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={teamPage === 0}
                  onClick={() => setTeamPage((p) => Math.max(0, p - 1))}
                  className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Trước
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={teamPage >= teamData.totalPages - 1}
                  onClick={() => setTeamPage((p) => p + 1)}
                  className="rounded-xl border-slate-200 dark:border-slate-700 text-xs font-semibold gap-1 cursor-pointer"
                >
                  Sau
                  <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* New Section Connected to GET /api/v1/lecturer/courses/{courseId}/students */}
      <LecturerCourseStudentsSection courseId={courseId} />
    </div>
  );
}
