const express = require("express");

const app = express();
const PORT = 3000;

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to the Home Page");
});

// About Route
app.get("/about", (req, res) => {
    res.send("Welcome to the About Page");
});

// Contact Route
app.get("/contact", (req, res) => {
    res.send("Welcome to the Contact Page");
});

// Services Route
app.get("/services", (req, res) => {
    res.send("Welcome to the Services Page");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
