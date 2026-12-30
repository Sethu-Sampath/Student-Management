const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;
const FRONTEND_ORIGIN = "http://localhost:5500";

const students = [
  { id: 1, name: "Rahul", course: "MERN", status: "Active" },
  { id: 2, name: "Priya", course: "Java", status: "Active" },
  { id: 3, name: "Aman", course: "MERN", status: "Inactive" },
  { id: 4, name: "Sneha", course: "Python", status: "Active" }
];

app.use(cors({ origin: FRONTEND_ORIGIN }));

app.get("/api/students", (req, res) => {
  res.status(200).json(students);
});

app.get("/api/students/:status(active|inactive)", (req, res) => {
  res.status(200).json(
    students.filter((student) => student.status.toLowerCase() === req.params.status)
  );
});

app.get("/api/students/count", (req, res) => {
  res.status(200).json({ count: students.length });
});

app.listen(PORT, () => {
  console.log(`Student roster is ready at http://localhost:${PORT}`);
});
