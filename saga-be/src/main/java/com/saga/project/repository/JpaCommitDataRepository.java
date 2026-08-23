package com.saga.project.repository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import com.saga.project.entity.CommitData;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import com.saga.academic.entity.Course;
import com.saga.user.entity.User;
import org.springframework.data.domain.Page;
import com.saga.academic.entity.CourseStudent;
import org.springframework.data.repository.query.Param;
public interface JpaCommitDataRepository extends JpaRepository<CommitData, UUID>, JpaSpecificationExecutor<CommitData> {
    Optional<CommitData> findByHash(String hash);

    long countByRepoId(UUID repoId);
    long countByAuthorEmail(String authorEmail);
    @Query("SELECT cd.commitDate FROM CommitData cd WHERE cd.authorEmail IN (SELECT u.email FROM User u JOIN CourseStudent cs ON u.id = cs.studentId JOIN Course c ON cs.courseId = c.id WHERE c.instructorId = :instructorId) AND cd.commitDate IS NOT NULL")
    java.util.List<java.time.LocalDateTime> findCommitDatesByInstructorId(@Param("instructorId") UUID instructorId);
    java.util.List<CommitData> findByAuthorEmailIn(java.util.List<String> emails);
    Page<CommitData> findByRepoId(UUID repoId, Pageable pageable);
}