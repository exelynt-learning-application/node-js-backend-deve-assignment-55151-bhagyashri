const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data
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
  const student = students.find(s => s.id === parseInt(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
});

// POST - Create Student
app.post("/students", (req, res) => {
  const { name, age, course } = req.body;

  if (!name || !age || !course) {
    return res.status(400).json({
      message: "Name, age and course are required."
    });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    age,
    course
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student created successfully.",
    student: newStudent
  });
});

// PUT - Update Student
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));

  if (!student) {
    return res.status(404).json({
      message: "Student not found."
    });
  }

  const { name, age, course } = req.body;

  student.name = name;
  student.age = age;
  student.course = course;

  res.status(200).json({
    message: "Student updated successfully.",
    student
  });
});

// DELETE - Student
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex(
    s => s.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Student not found."
    });
  }

  students.splice(index, 1);

  res.status(200).json({
    message: "Student deleted successfully."
  });
});

// Invalid Route
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found."
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
