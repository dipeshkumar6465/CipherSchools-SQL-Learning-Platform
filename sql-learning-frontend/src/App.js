import { useEffect, useState } from "react";
import SqlEditor from "./components/SqlEditor";
import AssignmentPanel from "./components/AssignmentPanel";
import SampleDataPanel from "./components/SampleDataPanel";
import ResultPanel from "./components/ResultPanel";
import assignments from "./data/assignments";
import QuestionPanel from "./components/QuestionPanel";

function App() {
  // =========================
  // STATE
  // =========================
  const [assignmentId, setAssignmentId] = useState("A101");
  const [result, setResult] = useState(null);
  const [hint, setHint] = useState("");
  const [history, setHistory] = useState([]);

  // Pagination (backend)
  const PAGE_SIZE = 5;
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [solved, setSolved] = useState(false);
  const [assignmentStatus, setAssignmentStatus] = useState({});

  const [lastSql, setLastSql] = useState("");

  // =========================
  // API CALLS
  // =========================
const runQuery = async (sql) => {
  setLastSql(sql); // store last query

  const res = await fetch("http://localhost:1509/api/sql/execute", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sql,
      assignmentId,
    }),
  });

  const data = await res.json();
  setResult(data.result);
  setHint(""); // clear hint initially

  loadHistory(0);
};

const getHint = async () => {
  if (!lastSql) return;

  const res = await fetch("http://localhost:1509/api/sql/hint", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sql: lastSql,
      assignmentId,
    }),
  });

  const data = await res.json();
  setHint(data.hint);
};



  const loadHistory = async (pageNumber = 0) => {
    try {
      const res = await fetch(
        `http://localhost:1509/api/history/assignment/${assignmentId}?page=${pageNumber}&size=${PAGE_SIZE}`
      );
      const data = await res.json();

      setHistory(data.content || []);
      setTotalPages(data.totalPages || 0);
      setPage(data.number || 0);
    } catch {
      setHistory([]);
    }
  };

  const loadAssignmentStatus = async () => {
    const res = await fetch(
      `http://localhost:1509/api/assignment/status/${assignmentId}`
    );
    const data = await res.json();
    setSolved(data.solved);
  };

  const loadAllAssignmentStatus = async () => {
    const statusMap = {};
    for (let a of assignments) {
      const res = await fetch(
        `http://localhost:1509/api/assignment/status/${a.id}`
      );
      const data = await res.json();
      statusMap[a.id] = data.solved;
    }
    setAssignmentStatus(statusMap);
  };

  // =========================
  // EFFECTS
  // =========================
  useEffect(() => {
    setPage(0);
    loadHistory(0);
    loadAssignmentStatus();
    loadAllAssignmentStatus();
  }, [assignmentId]);

  // =========================
  // UI HELPERS
  // =========================
  const getHintStyle = (text) => {
    if (!text) return {};
    if (text.startsWith("🟡")) return { background: "#fff3cd" };
    if (text.startsWith("🟠")) return { background: "#ffe5b4" };
    if (text.startsWith("🔴")) return { background: "#f8d7da" };
    return { background: "#d4edda" };
  };

  const solvedCount = Object.values(assignmentStatus).filter(Boolean).length;
  const progressPercent = Math.round(
    (solvedCount / assignments.length) * 100
  );

  // =========================
  // UI
  // =========================
  return (
    <div style={{ padding: "20px" }}>
      <h1>SQL Learning Platform</h1>

      {/* Progress */}
      <div style={{ marginBottom: "20px" }}>
        <strong>Progress: {progressPercent}%</strong>
        <div
          style={{
            height: "16px",
            background: "#e0e0e0",
            borderRadius: "8px",
            overflow: "hidden",
            marginTop: "6px",
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: "100%",
              background: "#28a745",
            }}
          />
        </div>
      </div>

      {/* Assignment Cards */}
      <AssignmentPanel
        assignmentId={assignmentId}
        setAssignmentId={setAssignmentId}
      />

      {/* Solved Badge */}
      <div style={{ marginBottom: "10px" }}>
        <span
          style={{
            padding: "6px 12px",
            borderRadius: "20px",
            fontWeight: "bold",
            backgroundColor: solved ? "#d4edda" : "#f8d7da",
          }}
        >
          {solved ? "✅ Solved" : "❌ Unsolved"}
        </span>
      </div>

          <QuestionPanel assignmentId={assignmentId} />

      {/* Question + Data */}
      <SampleDataPanel assignmentId={assignmentId} />

      {/* Editor */}
      <SqlEditor onRun={runQuery} />

      {/* Result */}
      <ResultPanel result={result} />

      {/* Hint */}
      {/* {hint && (
        <div style={{ padding: "10px", borderRadius: "6px", ...getHintStyle(hint) }}>
          {hint}
        </div>
      )} */}
      <h3>Hint</h3>

<button
  onClick={getHint}
  disabled={!lastSql}
  style={{
    padding: "6px 12px",
    marginBottom: "10px",
    cursor: lastSql ? "pointer" : "not-allowed",
  }}
>
  💡 Get Hint
</button>

{hint && (
  <div
    style={{
      padding: "10px",
      borderRadius: "6px",
      marginTop: "8px",
      ...getHintStyle(hint),
    }}
  >
    {hint}
  </div>
)}


      {/* History */}
      <h3>Query History</h3>

      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>SQL</th>
            <th>Status</th>
            <th>Count</th>
            <th>Hint</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {history.length === 0 ? (
            <tr>
              <td colSpan="5" align="center">
                No history found
              </td>
            </tr>
          ) : (
            history.map((item) => (
              <tr key={item.id}>
                <td>{item.sql}</td>
                <td style={{ color: item.success ? "green" : "red" }}>
                  {item.success ? "✔ Success" : "✖ Failed"}
                </td>
                <td>{item.resultCount}</td>
                <td>
                  <span style={{ padding: "4px 6px", ...getHintStyle(item.hint) }}>
                    {item.hint}
                  </span>
                </td>
                <td>{new Date(item.timestamp).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{ marginTop: "15px", textAlign: "center" }}>
        <button disabled={page === 0} onClick={() => loadHistory(page - 1)}>
          ◀ Prev
        </button>
        <strong style={{ margin: "0 10px" }}>
          Page {page + 1} of {totalPages || 1}
        </strong>
        <button
          disabled={page + 1 >= totalPages}
          onClick={() => loadHistory(page + 1)}
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}

export default App;
