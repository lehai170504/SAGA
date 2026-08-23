package com.saga.project.repository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import com.saga.project.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Pageable;
import com.saga.academic.entity.Team;
import org.springframework.data.jpa.repository.Query;
import com.saga.academic.entity.Course;
import org.springframework.data.domain.Page;
import com.saga.academic.entity.TeamMember;
import org.springframework.data.repository.query.Param;
public interface JpaTaskRepository extends JpaRepository<Task, UUID>, JpaSpecificationExecutor<Task> {
    Optional<Task> findByIssueKey(String issueKey);

    long countByBoardId(UUID boardId);
    long countByAssigneeId(UUID assigneeId);
    @Query("SELECT t.completedAt FROM Task t JOIN TeamMember tm ON t.assigneeId = tm.studentId JOIN Team team ON tm.teamId = team.id JOIN Course c ON team.courseId = c.id WHERE c.instructorId = :instructorId AND t.completedAt IS NOT NULL")
    java.util.List<java.time.LocalDateTime> findTaskCompletedDatesByInstructorId(@Param("instructorId") UUID instructorId);
    java.util.List<Task> findByAssigneeIdIn(java.util.List<UUID> assigneeIds);
    
    @Query("SELECT t FROM Task t WHERE t.sprintId = :sprintId AND t.status = :status")
    java.util.List<Task> findBySprintIdAndStatus(@Param("sprintId") String sprintId, @Param("status") String status);
    Page<Task> findByBoardId(UUID boardId, Pageable pageable);
}
