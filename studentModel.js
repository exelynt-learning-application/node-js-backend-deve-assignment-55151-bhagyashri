const mongoose = require("mongoose");

// Student Schema
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [18, "Age must be at least 18"],
    max: [60, "Age cannot exceed 60"]
  },
  department: {
    type: String,
    required: [true, "Department is required"],
    enum: ["Computer Science", "Information Technology", "Electronics", "Mechanical", "Civil"]
  }
});

// Create Model
const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
