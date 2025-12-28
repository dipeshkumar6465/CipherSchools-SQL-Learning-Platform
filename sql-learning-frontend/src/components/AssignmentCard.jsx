function AssignmentCard({ assignment, selected, onSelect }) {
  return (
    <div
      onClick={() => onSelect(assignment.id)}
      style={{
        border: selected ? "2px solid green" : "1px solid #ccc",
        padding: "15px",
        borderRadius: "8px",
        cursor: "pointer",
        background: selected ? "#f0fff4" : "#fff",
      }}
    >
      <h3>{assignment.id} — {assignment.title}</h3>

      <p>
        <strong>Difficulty:</strong>{" "}
        <span
          style={{
            color:
              assignment.difficulty === "Easy"
                ? "green"
                : assignment.difficulty === "Medium"
                ? "orange"
                : "red",
          }}
        >
          {assignment.difficulty}
        </span>
      </p>

      <p>{assignment.description}</p>
    </div>
  );
}

export default AssignmentCard;
