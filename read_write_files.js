const fs = require("fs");

// Read data from input.txt
fs.readFile("input.txt", "utf8", (err, data) => {
    if (err) {
        console.log("Error reading file:", err);
        return;
    }

    // Write data to output.txt
    fs.writeFile("output.txt", data, (err) => {
        if (err) {
            console.log("Error writing file:", err);
            return;
        }

        console.log("Data copied successfully!");
    });
});
