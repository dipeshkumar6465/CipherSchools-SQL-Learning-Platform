const assignmentQuestions = {
  A101: {
    title: "Total Sales per Customer",
    question:
      "Write an SQL query to calculate the total sales amount for each customer.",
    requirements: [
      "Use GROUP BY",
      "Use SUM on amount column",
      "Return customer_id and total_sales",
    ],
    expected:
      "Each row should represent one customer with their total sales.",
  },

  A102: {
    title: "Customer Order Summary",
    question:
      "Write an SQL query to display each user's name along with their total order amount.",
    requirements: [
      "Use JOIN between users and orders",
      "Group by user",
      "Return name and total_amount",
    ],
    expected:
      "One row per user with total amount spent.",
  },

  A103: {
    title: "Employees Above Average Salary",
    question:
      "Write an SQL query to find employees whose salary is greater than the average salary.",
    requirements: [
      "Use a subquery",
      "Do not hardcode values",
    ],
    expected:
      "Only employees earning above average salary should be returned.",
  },
};

export default assignmentQuestions;
