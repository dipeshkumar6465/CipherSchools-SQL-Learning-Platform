package com.cipher.sqltrainer.controller;

import com.cipher.sqltrainer.repository.SqlAttemptRepository;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/assignment")
@CrossOrigin(origins = "http://localhost:3000")
public class AssignmentController {

    private final SqlAttemptRepository repository;

    public AssignmentController(SqlAttemptRepository repository) {
        this.repository = repository;
    }

    // 🔹 Check if assignment is solved
    @GetMapping("/status/{assignmentId}")
    public Map<String, Boolean> getStatus(@PathVariable String assignmentId) {

        boolean solved = repository
                .findFirstByAssignmentIdAndSuccessOrderByResultCountDesc(
                        assignmentId,
                        true
                )
                .isPresent();

        Map<String, Boolean> response = new HashMap<>();
        response.put("solved", solved);

        return response;
    }
}
