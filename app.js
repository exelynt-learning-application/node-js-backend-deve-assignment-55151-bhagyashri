const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory student data
let students = [
  { id: 1, name: "Rahul", age: 20, course: "BCA" },
  { id: 2, name: "Priya", age: 21, course: "BSc" }
];

// GET - All Students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// GET - Student by ID
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
});

// POST - Add Student
app.post("/students", (req, res) => {
  const student = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age,
    course: req.body.course
  };

  students.push(student);

  res.status(201).json({
    message: "Student added successfully",
    student
  });
});

// PUT - Update Student
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  student.name = req.body.name;
  student.age = req.body.age;
  student.course = req.body.course;

  res.status(200).json({
    message: "Student updated successfully",
    student
  });
});

// DELETE - Delete Student
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students.splice(index, 1);

  res.status(200).json({
    message: "Student deleted successfully"
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
