const express = require("express");

const app = express();
const PORT = 3000;

// Sample Data
const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000
    },
    {
        id: 2,
        name: "Mobile",
        price: 20000
    },
    {
        id: 3,
        name: "Headphones",
        price: 1500
    }
];

// GET API
app.get("/api/products", (req, res) => {
    res.status(200).json(products);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
