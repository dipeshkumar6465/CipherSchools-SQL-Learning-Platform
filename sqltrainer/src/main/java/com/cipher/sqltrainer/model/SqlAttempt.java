package com.cipher.sqltrainer.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "sql_attempts")
public class SqlAttempt {

    @Id
    private String id;

    private String assignmentId;
    private String sql;
    private boolean success;
    private int resultCount;
    private String hint;

    private Instant timestamp; // ✅ FIX

    public SqlAttempt(
            String assignmentId,
            String sql,
            boolean success,
            int resultCount,
            String hint
    ) {
        this.assignmentId = assignmentId;
        this.sql = sql;
        this.success = success;
        this.resultCount = resultCount;
        this.hint = hint;
        this.timestamp = Instant.now(); // ✅ FIX
    }

    // 🔹 getters
    public String getSql() { return sql; }
    public boolean isSuccess() { return success; }
    public int getResultCount() { return resultCount; }
    public String getHint() { return hint; }
    public Instant getTimestamp() { return timestamp; }
}
