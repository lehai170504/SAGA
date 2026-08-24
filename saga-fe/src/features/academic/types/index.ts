export interface Semester {
  id: string;
  code: string;
  name: string;
  startDate: string;
  endDate: string;
  active?: boolean;
  isActive?: boolean;
}

export interface CreateSemesterPayload {
  code: string;
  name: string;
  startDate: string;
  endDate: string;
  active?: boolean;
}

export interface Subject {
  id: string;
  subjectCode: string;
  subjectName: string;
  code?: string;
  name?: string;
}

export interface CreateSubjectPayload {
  subjectCode: string;
  subjectName: string;
}

export interface AcademicClass {
  id: string;
  classCode: string;
}

export interface CreateClassPayload {
  classCode: string;
}

export interface Course {
  id: string;
  semesterId?: string;
  semesterName?: string;
  subjectId?: string;
  subjectName?: string;
  classId?: string;
  classCode?: string;
  instructorId?: string;
  instructorName?: string;
  courseCode?: string;
  capacity?: number;
}

export interface CreateCoursePayload {
  semesterId: string;
  subjectId: string;
  classId: string;
  instructorId: string;
}

export interface AddStudentToCoursePayload {
  email: string;
}

export interface CourseTeam {
  id: string;
  name: string;
}

export interface TeamMember {
  id: string;
  email: string;
  name: string;
  picture?: string;
  role?: string;
  status?: string;
}

export interface TeamDetails {
  id: string;
  name: string;
  leaderId?: string;
  members: TeamMember[];
}

export interface TeamTask {
  id: string;
  issueKey: string;
  status: string;
  storyPoint?: number;
  labels?: string[];
}

export interface TeamCommit {
  id: string;
  hash: string;
  message: string;
  authorEmail: string;
  branchName: string;
  createdAt: string;
}

export interface TeamMetrics {
  totalTasks: number;
  totalCommits: number;
  syncedJira: boolean;
  syncedGithub: boolean;
}

export interface AiProgressReport {
  report?: string;
  content?: string;
  summary?: string;
}

export interface CourseStudent {
  id: string;
  email: string;
  name: string;
  picture?: string;
  role?: string;
  status?: string;
}

export interface SortItem {
  direction?: string;
  nullHandling?: string;
  ascending?: boolean;
  property?: string;
  ignoreCase?: boolean;
}

export interface PageableInfo {
  pageNumber: number;
  pageSize: number;
  paged?: boolean;
  unpaged?: boolean;
  offset?: number;
  sort?: SortItem[];
}

export interface PageResponse<T> {
  totalPages: number;
  totalElements: number;
  pageable: PageableInfo;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  size: number;
  content: T[];
  number: number;
  sort?: SortItem[];
  empty: boolean;
}

export interface ApiResponse<T> {
  status: number;
  message?: string;
  data: T;
}
