const sampleData = {
  A101: {
    description: "Aggregate sales per customer",
    tables: [
      {
        name: "orders",
        schema: [
          { col: "order_id", type: "INT" },
          { col: "customer_id", type: "INT" },
          { col: "amount", type: "INT" },
        ],
        rows: [
          { order_id: 1, customer_id: 101, amount: 2000 },
          { order_id: 2, customer_id: 101, amount: 3000 },
          { order_id: 3, customer_id: 102, amount: 3200 },
        ],
      },
    ],
  },

  A102: {
    description: "Join users and orders",
    tables: [
      {
        name: "users",
        schema: [
          { col: "id", type: "INT" },
          { col: "name", type: "VARCHAR" },
        ],
        rows: [
          { id: 1, name: "Amit" },
          { id: 2, name: "Rahul" },
        ],
      },
      {
        name: "orders",
        schema: [
          { col: "order_id", type: "INT" },
          { col: "user_id", type: "INT" },
          { col: "amount", type: "INT" },
        ],
        rows: [
          { order_id: 10, user_id: 1, amount: 2000 },
          { order_id: 11, user_id: 2, amount: 3500 },
        ],
      },
    ],
  },

  A103: {
    description: "Subqueries with employees",
    tables: [
      {
        name: "employees",
        schema: [
          { col: "emp_id", type: "INT" },
          { col: "dept", type: "VARCHAR" },
          { col: "salary", type: "INT" },
        ],
        rows: [
          { emp_id: 1, dept: "IT", salary: 60000 },
          { emp_id: 2, dept: "HR", salary: 45000 },
        ],
      },
    ],
  },
};

export default sampleData;
