const os = require("os");

// Display System Information
console.log("===== System Information =====");

console.log("Hostname:", os.hostname());
console.log("Platform:", os.platform());
console.log("CPU Model:", os.cpus()[0].model);
console.log("Number of CPU Cores:", os.cpus().length);

console.log("Total Memory:", (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2), "GB");
console.log("Free Memory:", (os.freemem() / (1024 * 1024 * 1024)).toFixed(2), "GB");

console.log("System Uptime:", os.uptime(), "seconds");
