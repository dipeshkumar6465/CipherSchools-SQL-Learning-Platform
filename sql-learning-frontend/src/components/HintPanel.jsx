function HintPanel({ hint }) {
  if (!hint) return null;

  return (
    <div style={{ marginTop: "16px", background: "#f5f5f5", padding: "10px" }}>
      <h3>Hint</h3>
      <p>💡 {hint}</p>
    </div>
  );
}

export default HintPanel;
