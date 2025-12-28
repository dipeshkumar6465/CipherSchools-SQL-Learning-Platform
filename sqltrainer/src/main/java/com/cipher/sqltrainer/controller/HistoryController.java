package com.cipher.sqltrainer.controller;

import com.cipher.sqltrainer.model.SqlAttempt;
import com.cipher.sqltrainer.repository.SqlAttemptRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/history")
@CrossOrigin(origins = "http://localhost:3000")
public class HistoryController {

    private final SqlAttemptRepository repository;

    public HistoryController(SqlAttemptRepository repository) {
        this.repository = repository;
    }

    // 🔹 Paginated history by assignment
    @GetMapping("/assignment/{assignmentId}")
    public Page<SqlAttempt> byAssignment(
            @PathVariable String assignmentId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size
    ) {
        return repository.findByAssignmentId(
                assignmentId,
                PageRequest.of(page, size, Sort.by("timestamp").descending())
        );
    }
}
