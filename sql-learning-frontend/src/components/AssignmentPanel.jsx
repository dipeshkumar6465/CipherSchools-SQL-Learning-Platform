import assignments from "../data/assignments";
import AssignmentCard from "./AssignmentCard";

function AssignmentPanel({ assignmentId, setAssignmentId }) {
  return (
    <div style={{ marginBottom: "25px" }}>
      <h2>Assignments</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px",
        }}
      >
        {assignments.map((a) => (
          <AssignmentCard
            key={a.id}
            assignment={a}
            selected={a.id === assignmentId}
            onSelect={setAssignmentId}
          />
        ))}
      </div>
    </div>
  );
}

export default AssignmentPanel;



// const assignmentData = {
//   A101: {
//     title: "GROUP BY Basics",
//     description:
//       "Write an SQL query to find the total sales amount per customer.",
//     requirements: [
//       "Use GROUP BY",
//       "Use SUM(amount)",
//       "Do not use SELECT *",
//     ],
//   },
//   A102: {
//     title: "JOIN Operations",
//     description:
//       "Fetch customer names along with their total order amount.",
//     requirements: [
//       "Use INNER JOIN",
//       "Group by customer",
//     ],
//   },
//   A103: {
//     title: "Subqueries",
//     description:
//       "Find customers whose total spending is above the average spending.",
//     requirements: [
//       "Use a subquery",
//       "Compare against average",
//     ],
//   },
// };

// function AssignmentPanel({ assignmentId }) {
//   const assignment = assignmentData[assignmentId];

//   if (!assignment) return null;

//   return (
//     <div
//       style={{
//         border: "1px solid #ccc",
//         padding: "15px",
//         marginBottom: "15px",
//         borderRadius: "6px",
//         background: "#fafafa",
//       }}
//     >
//       <h2>{assignment.title}</h2>
//       <p>{assignment.description}</p>

//       <strong>Requirements:</strong>
//       <ul>
//         {assignment.requirements.map((req, idx) => (
//           <li key={idx}>{req}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default AssignmentPanel;
