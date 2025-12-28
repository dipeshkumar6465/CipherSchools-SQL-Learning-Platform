# CipherSchools SQL Learning Platform 🚀

A full-stack SQL learning platform built as part of the CipherSchools assignment.  
The application allows users to practice SQL queries on structured assignments with real-time execution, hints, and history tracking.

---

## 📌 Features

### ✅ Assignment Management
- Multiple SQL assignments (GROUP BY, JOIN, SUBQUERY)
- Assignment difficulty, description, and requirements
- Assignment switching with progress tracking

### ✅ SQL Execution Engine
- Execute SQL queries safely on backend
- MySQL-based sandbox execution
- Error handling and result validation

### ✅ Interactive SQL Editor
- Monaco Editor for writing SQL queries
- Clean UI similar to professional SQL tools

### ✅ Result Viewer
- Results displayed in tabular format
- No raw JSON shown to users

### ✅ Hint System
- Manual **Get Hint** button
- Context-aware hints based on assignment and query
- Beginner-friendly guidance (not full solutions)

### ✅ Query History
- Stores all attempts with:
  - SQL query
  - Success / failure
  - Result count
  - Hint
  - Timestamp
- Pagination supported
- Filtered by assignment

### ✅ Sample Data Viewer
- Displays table schemas
- Shows sample rows for better understanding

---

## 🛠 Tech Stack

### Frontend
- React.js
- Monaco Editor
- Fetch API

### Backend
- Spring Boot
- Java 17
- JDBC Template
- REST APIs

### Databases
- MySQL (SQL execution)
- MongoDB (query history & hints)

---

## 📂 Project Structure
Cipher-SQL/
├── sqltrainer/ # Spring Boot backend
├── sql-learning-frontend/ # React frontend
└── README.md

## ▶️ How to Run Locally

### Backend (Spring Boot)
1. Open `sqltrainer` in IntelliJ / VS Code
2. Configure `application.properties`
3. Run the application
4. Backend runs on:
http://localhost:1509

### Frontend (React)
```bash
cd sql-learning-frontend
npm install
npm start
Frontend runs on:

arduino
Copy code
http://localhost:3000