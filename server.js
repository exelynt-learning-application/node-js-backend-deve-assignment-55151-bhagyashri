const http = require("http");

// Create HTTP Server
const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to Node.js");
});

// Start Server
server.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});
