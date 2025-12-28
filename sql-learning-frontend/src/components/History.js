import { useEffect, useState } from "react";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const res = await fetch("http://localhost:1509/api/history/all");
    const data = await res.json();
    setHistory(data);
  };

  return (
    <div>
      <h3>Query History</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>SQL</th>
            <th>Success</th>
            <th>Result Count</th>
            <th>Hint</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {history.map((row, index) => (
            <tr key={index}>
              <td>{row.sql}</td>

              <td style={{ color: row.success ? "green" : "red" }}>
                {row.success ? "✔ Success" : "❌ Failed"}
              </td>

              <td>{row.resultCount}</td>

              <td>{row.hint}</td>

              <td>
                {row.timestamp
                  ? new Date(row.timestamp).toLocaleString()
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default History;
