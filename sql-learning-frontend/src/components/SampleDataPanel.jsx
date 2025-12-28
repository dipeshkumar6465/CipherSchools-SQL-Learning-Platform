import sampleData from "../data/sampleData";

function SampleDataPanel({ assignmentId }) {
  const data = sampleData[assignmentId];

  if (!data) return null;

  return (
    <div style={{ margin: "20px 0" }}>
      <h3>Sample Data</h3>
      <p style={{ color: "#555" }}>{data.description}</p>

      {data.tables.map((table) => (
        <div
          key={table.name}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "15px",
          }}
        >
          <h4>Table: {table.name}</h4>

          {/* Schema */}
          <strong>Schema</strong>
          <ul>
            {table.schema.map((s, i) => (
              <li key={i}>
                {s.col} : {s.type}
              </li>
            ))}
          </ul>

          {/* Sample Rows */}
          <strong>Sample Rows</strong>
          <table border="1" cellPadding="6" width="100%">
            <thead>
              <tr>
                {Object.keys(table.rows[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i}>
                  {Object.values(row).map((val, j) => (
                    <td key={j}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default SampleDataPanel;
