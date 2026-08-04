const mongoose = require("mongoose");

// MongoDB Connection URL
const MONGO_URL = "mongodb://127.0.0.1:27017/studentdb";

// Connect to MongoDB
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((err) => {
    console.log("Connection Error:", err.message);
  });
