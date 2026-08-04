const express = require("express");

const app = express();
const PORT = 3000;

// Home Route
app.get("/", (req, res) => {
    res.status(200).send("Welcome to the Home Page");
});

// About Route
app.get("/about", (req, res) => {
    res.status(200).send("Welcome to the About Page");
});

// Services Route
app.get("/services", (req, res) => {
    res.status(200).send("Welcome to the Services Page");
});

// Contact Route
app.get("/contact", (req, res) => {
    res.status(200).send("Welcome to the Contact Page");
});

// Handle Invalid Routes (404)
app.use((req, res) => {
    res.status(404).send("404 Error: Page Not Found");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
