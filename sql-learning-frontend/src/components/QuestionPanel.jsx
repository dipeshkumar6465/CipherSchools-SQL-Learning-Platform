import assignmentQuestions from "../data/assignmentQuestions";

function QuestionPanel({ assignmentId }) {
  const q = assignmentQuestions[assignmentId];
  if (!q) return null;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        marginBottom: "20px",
        background: "#f9f9f9",
      }}
    >
      <h2>{q.title}</h2>

      <p>{q.question}</p>

      <strong>Requirements:</strong>
      <ul>
        {q.requirements.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>

      <strong>Expected Output:</strong>
      <p style={{ color: "#555" }}>{q.expected}</p>
    </div>
  );
}

export default QuestionPanel;
