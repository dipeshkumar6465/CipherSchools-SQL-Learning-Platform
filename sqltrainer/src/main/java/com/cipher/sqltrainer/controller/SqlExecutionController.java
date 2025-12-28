package com.cipher.sqltrainer.controller;

import com.cipher.sqltrainer.hint.HintService;
import com.cipher.sqltrainer.model.SqlAttempt;
import com.cipher.sqltrainer.repository.SqlAttemptRepository;
import com.cipher.sqltrainer.service.SqlExecutionService;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/sql")
@CrossOrigin(origins = "http://localhost:3000")
public class SqlExecutionController {

    private final SqlExecutionService sqlExecutionService;
    private final HintService hintService;
    private final SqlAttemptRepository sqlAttemptRepository;

    public SqlExecutionController(
            SqlExecutionService sqlExecutionService,
            HintService hintService,
            SqlAttemptRepository sqlAttemptRepository
    ) {
        this.sqlExecutionService = sqlExecutionService;
        this.hintService = hintService;
        this.sqlAttemptRepository = sqlAttemptRepository;
    }

    @PostMapping("/execute")
    public Map<String, Object> executeSql(@RequestBody Map<String, String> payload) {

        String sql = payload.get("sql");
        String assignmentId = payload.getOrDefault("assignmentId", "A101");

        Map<String, Object> response = new HashMap<>();

        try {
            // 1️⃣ Execute SQL
            List<Map<String, Object>> result = sqlExecutionService.executeSelect(sql);
            int resultCount = result.size();

            // 2️⃣ Generate hint
            String hint = hintService.generateHint(assignmentId, sql, true);

            // 3️⃣ Find BEST previous success (if any)
            Optional<SqlAttempt> bestAttempt =
                    sqlAttemptRepository
                            .findFirstByAssignmentIdAndSuccessOrderByResultCountDesc(
                                    assignmentId,
                                    true
                            );

            // 4️⃣ Save ONLY if better OR no previous success
            if (bestAttempt.isEmpty()
                    || resultCount > bestAttempt.get().getResultCount()) {

                SqlAttempt attempt = new SqlAttempt(
                        assignmentId,
                        sql,
                        true,
                        resultCount,
                        hint
                );
                sqlAttemptRepository.save(attempt);
            }

            response.put("success", true);
            response.put("result", result);
            response.put("hint", hint);

        } catch (Exception e) {

            // ❌ Always save failed attempts
            String hint = hintService.generateHint(assignmentId, sql, false);

            SqlAttempt attempt = new SqlAttempt(
                    assignmentId,
                    sql,
                    false,
                    0,
                    hint
            );

            sqlAttemptRepository.save(attempt);

            response.put("success", false);
            response.put("result", null);
            response.put("hint", hint);
        }


        return response;
    }
    @PostMapping("/hint")
    public Map<String, String> getHint(@RequestBody Map<String, String> payload) {

        String sql = payload.get("sql");
        String assignmentId = payload.getOrDefault("assignmentId", "A101");

        String hint = hintService.generateHint(assignmentId, sql, false);

        Map<String, String> response = new HashMap<>();
        response.put("hint", hint);

        return response;
    }

}
