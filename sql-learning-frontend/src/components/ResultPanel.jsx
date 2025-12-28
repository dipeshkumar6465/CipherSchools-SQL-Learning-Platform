function ResultPanel({ result }) {
  if (!result || result.length === 0) {
    return <p>No result</p>;
  }

  const columns = Object.keys(result[0]);

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Result</h3>

      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {result.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col}>{row[col]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ResultPanel;
