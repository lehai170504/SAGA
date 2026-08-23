package com.saga.academic.service;

import com.saga.academic.dto.CourseDTO;
import com.saga.academic.dto.SemesterDTO;
import com.saga.academic.dto.TeamDTO;
import com.saga.academic.dto.TeamDetailDTO;
import com.saga.academic.entity.Course;
import com.saga.academic.entity.Team;
import com.saga.academic.entity.TeamMember;
import com.saga.academic.repository.JpaCourseRepository;
import com.saga.academic.repository.JpaSemesterRepository;
import com.saga.academic.repository.JpaTeamMemberRepository;
import com.saga.academic.repository.JpaTeamRepository;
import com.saga.academic.repository.JpaCourseStudentRepository;
import com.saga.shared.exception.UnauthorizedException;
import com.saga.user.dto.UserResponseDTO;
import com.saga.user.repository.JpaUserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class AcademicQueryServiceImpl implements AcademicQueryService {

        private final JpaSemesterRepository semesterRepository;
        private final JpaCourseRepository courseRepository;
        private final JpaTeamRepository teamRepository;
        private final JpaTeamMemberRepository teamMemberRepository;
        private final JpaUserRepository userRepository;
        private final JpaCourseStudentRepository courseStudentRepository;

        public AcademicQueryServiceImpl(JpaSemesterRepository semesterRepository, JpaCourseRepository courseRepository,
                        JpaTeamRepository teamRepository, JpaTeamMemberRepository teamMemberRepository,
                        JpaUserRepository userRepository, JpaCourseStudentRepository courseStudentRepository) {
                this.semesterRepository = semesterRepository;
                this.courseRepository = courseRepository;
                this.teamRepository = teamRepository;
                this.teamMemberRepository = teamMemberRepository;
                this.userRepository = userRepository;
                this.courseStudentRepository = courseStudentRepository;
        }

        @Override
        public Page<SemesterDTO> getSemesters(Pageable pageable, String search) {
                return semesterRepository.findAll(pageable).map(s -> SemesterDTO.builder()
                                .id(s.getId()).code(s.getCode()).name(s.getName())
                                .startDate(s.getStartDate()).endDate(s.getEndDate())
                                .isActive(s.getStartDate() != null && s.getEndDate() != null &&
                                                !java.time.LocalDate.now().isBefore(s.getStartDate()) &&
                                                !java.time.LocalDate.now().isAfter(s.getEndDate()))
                                .build());
        }

        @Override
        public Page<CourseDTO> getCourses(Pageable pageable, String search) {
                return courseRepository.findAll(pageable).map(c -> CourseDTO.builder()
                                .id(c.getId()).semesterId(c.getSemesterId()).subjectId(c.getSubjectId())
                                .classId(c.getClassId()).instructorId(c.getInstructorId()).build());
        }

        @Override
        public Page<CourseDTO> getCoursesByLecturer(UUID lecturerId, Pageable pageable, String search) {
                return courseRepository.findByInstructorId(lecturerId, pageable).map(c -> CourseDTO.builder()
                                .id(c.getId()).semesterId(c.getSemesterId()).subjectId(c.getSubjectId())
                                .classId(c.getClassId()).instructorId(c.getInstructorId()).build());
        }

        @Override
        public Page<UserResponseDTO> getCourseStudents(UUID courseId, UUID lecturerId, Pageable pageable,
                        String search) {
                Course course = courseRepository.findById(courseId)
                                .orElseThrow(() -> new IllegalArgumentException("Course not found"));
                if (lecturerId != null && !course.getInstructorId().equals(lecturerId))
                        throw new UnauthorizedException(
                                        "Access Denied: Bạn không phụ trách lớp này.");

                return userRepository.findUsersByCourseId(courseId, pageable)
                                .map(u -> UserResponseDTO.builder()
                                                .id(u.getId())
                                                .email(u.getEmail())
                                                .name(u.getName())
                                                .picture(u.getPicture())
                                                .role(u.getRole() != null ? u.getRole().name() : null)
                                                .status(u.getStatus() != null ? u.getStatus().name() : null)
                                                .build());
        }

        @Override
        public Page<UserResponseDTO> getCourseStudentsForStudent(UUID courseId, UUID studentId, Pageable pageable,
                        String search) {
                // Ensure the student is actually in the course
                courseStudentRepository.findByCourseIdAndStudentId(courseId, studentId)
                                .orElseThrow(() -> new UnauthorizedException(
                                                "Access Denied: Bạn không thuộc lớp này."));

                // Then just return the students like normal
                return getCourseStudents(courseId, null, pageable, search);
        }

        @Override
        public Page<TeamDTO> getCourseTeams(UUID courseId, UUID lecturerId, Pageable pageable, String search) {
                Course course = courseRepository.findById(courseId)
                                .orElseThrow(() -> new IllegalArgumentException("Course not found"));
                if (!course.getInstructorId().equals(lecturerId))
                        throw new UnauthorizedException(
                                        "Access Denied: Bạn không phụ trách lớp này.");

                return teamRepository.findByCourseId(courseId, pageable)
                                .map(t -> TeamDTO.builder().id(t.getId()).name(t.getName()).build());
        }

        @Override
        public Page<CourseDTO> getCoursesByStudent(UUID studentId, Pageable pageable, String search) {
                return courseRepository.findCoursesByStudentId(studentId, pageable)
                                .map(c -> CourseDTO.builder()
                                                .id(c.getId()).semesterId(c.getSemesterId()).subjectId(c.getSubjectId())
                                                .classId(c.getClassId()).instructorId(c.getInstructorId()).build());
        }

        @Override
        public TeamDetailDTO getMyTeamInCourse(UUID courseId, UUID studentId) {
                List<Team> teams = teamRepository.findByCourseId(courseId);

                for (Team t : teams) {
                        Optional<TeamMember> member = teamMemberRepository.findByTeamIdAndStudentId(t.getId(),
                                        studentId);
                        if (member.isPresent()) {
                                List<TeamMember> teamMembers = teamMemberRepository.findByTeamId(t.getId());
                                List<UUID> memberIds = teamMembers.stream()
                                                .map(TeamMember::getStudentId)
                                                .collect(Collectors.toList());
                                UUID leaderId = teamMembers.stream()
                                                .filter(m -> Boolean.TRUE.equals(m.getIsLeader()))
                                                .map(TeamMember::getStudentId)
                                                .findFirst().orElse(null);

                                List<UserResponseDTO> members = userRepository.findAllById(memberIds).stream()
                                                .map(u -> UserResponseDTO.builder()
                                                                .id(u.getId())
                                                                .email(u.getEmail())
                                                                .name(u.getName())
                                                                .picture(u.getPicture())
                                                                .role(u.getRole() != null ? u.getRole().name() : null)
                                                                .status(u.getStatus() != null ? u.getStatus().name()
                                                                                : null)
                                                                .build())
                                                .collect(Collectors.toList());

                                return TeamDetailDTO.builder().id(t.getId()).name(t.getName()).leaderId(leaderId)
                                                .members(members).build();
                        }
                }
                throw new IllegalArgumentException("Student is not in any team in this course");
        }

        @Override
        public TeamDetailDTO getTeamDetailForLecturer(UUID courseId, UUID teamId, UUID lecturerId) {
                Course course = courseRepository.findById(courseId)
                                .orElseThrow(() -> new IllegalArgumentException("Course not found"));
                if (!course.getInstructorId().equals(lecturerId)) {
                        throw new UnauthorizedException("Access Denied: Bạn không phụ trách lớp này.");
                }

                Team team = teamRepository.findById(teamId)
                                .orElseThrow(() -> new IllegalArgumentException("Team not found"));
                if (!team.getCourseId().equals(courseId)) {
                        throw new IllegalArgumentException("Team does not belong to this course");
                }

                List<TeamMember> teamMembers = teamMemberRepository.findByTeamId(teamId);
                List<UUID> memberIds = teamMembers.stream()
                                .map(TeamMember::getStudentId)
                                .collect(Collectors.toList());
                UUID leaderId = teamMembers.stream()
                                .filter(m -> Boolean.TRUE.equals(m.getIsLeader()))
                                .map(TeamMember::getStudentId)
                                .findFirst().orElse(null);

                List<UserResponseDTO> members = userRepository.findAllById(memberIds).stream()
                                .map(u -> UserResponseDTO.builder()
                                                .id(u.getId())
                                                .email(u.getEmail())
                                                .name(u.getName())
                                                .picture(u.getPicture())
                                                .role(u.getRole() != null ? u.getRole().name() : null)
                                                .status(u.getStatus() != null ? u.getStatus().name() : null)
                                                .build())
                                .collect(Collectors.toList());

                return TeamDetailDTO.builder().id(team.getId()).name(team.getName()).leaderId(leaderId).members(members)
                                .build();
        }
}
