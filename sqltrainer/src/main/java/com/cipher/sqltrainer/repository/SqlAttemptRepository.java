package com.cipher.sqltrainer.repository;

import com.cipher.sqltrainer.model.SqlAttempt;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface SqlAttemptRepository
        extends MongoRepository<SqlAttempt, String> {

    List<SqlAttempt> findByAssignmentId(String assignmentId);

    List<SqlAttempt> findBySuccess(boolean success);

    Optional<SqlAttempt>
    findFirstByAssignmentIdAndSuccessOrderByResultCountDesc(
            String assignmentId,
            boolean success
    );

    // ✅ PAGINATION
    Page<SqlAttempt> findByAssignmentId(
            String assignmentId,
            Pageable pageable
    );
}
