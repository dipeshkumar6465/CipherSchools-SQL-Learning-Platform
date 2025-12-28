import Editor from "@monaco-editor/react";
import { useState } from "react";

function SqlEditor({ onRun }) {
  const [query, setQuery] = useState("SELECT * FROM users;");

  return (
    <div>
      <h3>SQL Editor</h3>

      <Editor
        height="200px"
        language="sql"
        theme="vs-dark"
        value={query}
        onChange={(value) => setQuery(value)}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
        }}
      />

      <button
        onClick={() => onRun(query)}
        style={{ marginTop: "10px", padding: "8px 12px" }}
      >
        Run Query
      </button>
    </div>
  );
}

export default SqlEditor;
