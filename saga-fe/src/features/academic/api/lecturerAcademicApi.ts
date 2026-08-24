import { axiosClient } from "@/lib/axios";
import { Course, CourseTeam, TeamDetails, TeamTask, TeamCommit, TeamMetrics, AiProgressReport, CourseStudent, PageResponse, ApiResponse } from "../types";

export const lecturerAcademicApi = {
  getLecturerCourses: async (page = 0, size = 10, search?: string, semesterId?: string) => {
    const queryParams = new URLSearchParams();
    queryParams.append("page", page.toString());
    queryParams.append("size", size.toString());
    if (search && search.trim()) {
      queryParams.append("search", search.trim());
    }
    if (semesterId && semesterId.trim() && semesterId !== "ALL") {
      queryParams.append("semesterId", semesterId.trim());
    }

    const { data } = await axiosClient.get<ApiResponse<PageResponse<Course>>>(
      `/lecturer/courses?${queryParams.toString()}`
    );
    return data.data;
  },

  getCourseTeams: async (courseId: string, page = 0, size = 10, search?: string) => {
    const queryParams = new URLSearchParams();
    queryParams.append("page", page.toString());
    queryParams.append("size", size.toString());
    if (search && search.trim()) {
      queryParams.append("search", search.trim());
    }

    const { data } = await axiosClient.get<ApiResponse<PageResponse<CourseTeam>>>(
      `/lecturer/courses/${courseId}/teams?${queryParams.toString()}`
    );
    return data.data;
  },

  getTeamDetails: async (courseId: string, teamId: string) => {
    const { data } = await axiosClient.get<ApiResponse<TeamDetails>>(
      `/lecturer/courses/${courseId}/teams/${teamId}`
    );
    return data.data;
  },

  getTeamTasks: async (teamId: string, page = 0, size = 10) => {
    const queryParams = new URLSearchParams();
    queryParams.append("page", page.toString());
    queryParams.append("size", size.toString());

    const { data } = await axiosClient.get<ApiResponse<PageResponse<TeamTask>>>(
      `/lecturer/teams/${teamId}/project/tasks?${queryParams.toString()}`
    );
    return data.data;
  },

  getTeamCommits: async (teamId: string, page = 0, size = 10) => {
    const queryParams = new URLSearchParams();
    queryParams.append("page", page.toString());
    queryParams.append("size", size.toString());

    const { data } = await axiosClient.get<ApiResponse<PageResponse<TeamCommit>>>(
      `/lecturer/teams/${teamId}/project/commits?${queryParams.toString()}`
    );
    return data.data;
  },

  getTeamMetrics: async (teamId: string) => {
    const { data } = await axiosClient.get<ApiResponse<TeamMetrics>>(
      `/lecturer/teams/${teamId}/project/metrics`
    );
    return data.data;
  },

  getTeamAiProgressReport: async (teamId: string, promptText?: string) => {
    const queryParams = new URLSearchParams();
    if (promptText && promptText.trim()) {
      queryParams.append("aiProgressReportService", promptText.trim());
    }

    const url = queryParams.toString()
      ? `/lecturer/teams/${teamId}/project/ai-progress?${queryParams.toString()}`
      : `/lecturer/teams/${teamId}/project/ai-progress`;

    const { data } = await axiosClient.get<ApiResponse<string | AiProgressReport>>(url);
    if (typeof data.data === "string") {
      return data.data;
    }
    return data.data?.report || data.data?.content || data.data?.summary || JSON.stringify(data.data);
  },

  getLecturerCourseStudents: async (courseId: string, page = 0, size = 10, search?: string) => {
    const queryParams = new URLSearchParams();
    queryParams.append("page", page.toString());
    queryParams.append("size", size.toString());
    if (search && search.trim()) {
      queryParams.append("search", search.trim());
    }

    const { data } = await axiosClient.get<ApiResponse<PageResponse<CourseStudent>>>(
      `/lecturer/courses/${courseId}/students?${queryParams.toString()}`
    );
    return data.data;
  },

  downloadTeamGroupingTemplate: async (courseId: string) => {
    const response = await axiosClient.get(
      `/courses/${courseId}/template`,
      {
        responseType: "blob",
      }
    );

    const contentType =
      typeof response.headers["content-type"] === "string"
        ? response.headers["content-type"]
        : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

    const blob = new Blob([response.data], { type: contentType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Team_Grouping_Template_${courseId}.xlsx`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },

  importTeams: async (courseId: string, file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const { data } = await axiosClient.post<ApiResponse<void>>(
      `/courses/${courseId}/import-teams`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return data.data;
  },

  updateTeamLeader: async (courseId: string, teamId: string, newLeaderStudentId: string) => {
    const { data } = await axiosClient.put<ApiResponse<void>>(
      `/courses/${courseId}/teams/${teamId}/leader`,
      { newLeaderStudentId }
    );
    return data.data;
  },
};
