import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosClient } from "@/lib/axios";
import { lecturerAcademicApi } from "./lecturerAcademicApi";

export const useLecturerCourses = (page = 0, size = 10, search?: string, semesterId?: string) => {
  return useQuery({
    queryKey: ["lecturer-courses", page, size, search, semesterId],
    queryFn: () => lecturerAcademicApi.getLecturerCourses(page, size, search, semesterId),
  });
};

export const useCourseTeams = (courseId: string, page = 0, size = 10, search?: string) => {
  return useQuery({
    queryKey: ["course-teams", courseId, page, size, search],
    queryFn: () => lecturerAcademicApi.getCourseTeams(courseId, page, size, search),
    enabled: !!courseId,
  });
};

export const useTeamDetails = (courseId: string, teamId: string, enabled = true) => {
  return useQuery({
    queryKey: ["team-details", courseId, teamId],
    queryFn: () => lecturerAcademicApi.getTeamDetails(courseId, teamId),
    enabled: !!courseId && !!teamId && enabled,
  });
};

export const useTeamTasks = (teamId: string, page = 0, size = 6, enabled = true) => {
  return useQuery({
    queryKey: ["team-tasks", teamId, page, size],
    queryFn: () => lecturerAcademicApi.getTeamTasks(teamId, page, size),
    enabled: !!teamId && enabled,
  });
};

export const useTeamCommits = (teamId: string, page = 0, size = 6, enabled = true) => {
  return useQuery({
    queryKey: ["team-commits", teamId, page, size],
    queryFn: () => lecturerAcademicApi.getTeamCommits(teamId, page, size),
    enabled: !!teamId && enabled,
  });
};

export const useTeamMetrics = (teamId: string, enabled = true) => {
  return useQuery({
    queryKey: ["team-metrics", teamId],
    queryFn: () => lecturerAcademicApi.getTeamMetrics(teamId),
    enabled: !!teamId && enabled,
  });
};

export const useLecturerCourseStudents = (courseId: string, page = 0, size = 10, search?: string) => {
  return useQuery({
    queryKey: ["lecturer-course-students", courseId, page, size, search],
    queryFn: () => lecturerAcademicApi.getLecturerCourseStudents(courseId, page, size, search),
    enabled: !!courseId,
  });
};

export const useDownloadTeamGroupingTemplate = () => {
  return useMutation({
    mutationFn: (courseId: string) => lecturerAcademicApi.downloadTeamGroupingTemplate(courseId),
  });
};

export const useImportTeams = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ courseId, file }: { courseId: string; file: File }) =>
      lecturerAcademicApi.importTeams(courseId, file),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["course-teams", variables.courseId] });
      queryClient.invalidateQueries({ queryKey: ["lecturer-courses"] });
      queryClient.invalidateQueries({ queryKey: ["lecturer-course-students", variables.courseId] });
    },
  });
};

export const useCourseRoster = (courseId: string) => {
  return useQuery({
    queryKey: ["roster", courseId],
    queryFn: async () => {
      // Stub
      return [];
    },
  });
};

export const useImportRoster = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ courseId, file }: { courseId: string; file: File }) => {
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await axiosClient.post(`/academic/courses/${courseId}/roster/import`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["roster", variables.courseId] });
      queryClient.invalidateQueries({ queryKey: ["course-teams", variables.courseId] });
      queryClient.invalidateQueries({ queryKey: ["lecturer-courses"] });
      queryClient.invalidateQueries({ queryKey: ["lecturer-course-students", variables.courseId] });
    },
  });
};

export const useTeamAiProgress = (teamId: string, enabled = true) => {
  return useQuery({
    queryKey: ["lecturer", "team-ai-progress", teamId],
    queryFn: () => lecturerAcademicApi.getTeamAiProgressReport(teamId),
    enabled: !!teamId && enabled,
    staleTime: 1000 * 60 * 5,
  });
};

export const useSendTeamAiPrompt = () => {
  return useMutation({
    mutationFn: async ({ teamId, promptText }: { teamId: string; promptText?: string }) =>
      lecturerAcademicApi.getTeamAiProgressReport(teamId, promptText),
  });
};

export const useUpdateTeamLeader = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ courseId, teamId, newLeaderStudentId }: { courseId: string; teamId: string; newLeaderStudentId: string }) =>
      lecturerAcademicApi.updateTeamLeader(courseId, teamId, newLeaderStudentId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["team-details", variables.courseId, variables.teamId] });
      queryClient.invalidateQueries({ queryKey: ["course-teams", variables.courseId] });
    },
  });
};
