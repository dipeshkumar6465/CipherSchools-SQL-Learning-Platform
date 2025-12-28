package com.cipher.sqltrainer.hint;

import org.springframework.stereotype.Service;

@Service
public class HintService {

    public String generateHint(String assignmentId, String sql, boolean success) {

        sql = sql.toLowerCase();

        // ✅ Fully correct
        if (success) {
            return "Correct 👍 Well done!";
        }

        // 🔹 Assignment A101 → GROUP BY + aggregation
        if ("a101".equalsIgnoreCase(assignmentId)) {

            boolean hasSum = sql.contains("sum(");
            boolean hasGroupBy = sql.contains("group by");
            boolean hasHaving = sql.contains("having");
            boolean hasWhere = sql.contains("where");

            if (hasSum && !hasGroupBy) {
                return "You are using SUM(). Did you forget GROUP BY?";
            }

            if (hasSum && hasWhere && !hasHaving) {
                return "You're close! Use HAVING instead of WHERE for aggregate conditions.";
            }

            if (sql.contains("select *")) {
                return "Avoid SELECT *. Choose only required columns.";
            }

            if (hasGroupBy && !hasSum) {
                return "GROUP BY used, but aggregation function is missing.";
            }

            return "Good attempt. Check grouping columns and aggregation logic.";
        }

        // 🔹 Future assignments (JOINs etc.)
        return "Check SQL syntax, table names, and logical conditions.";
    }
}
