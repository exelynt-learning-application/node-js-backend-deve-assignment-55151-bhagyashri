const fs = require("fs");

const fileName = "sample.txt";

// Create File
fs.writeFile(fileName, "Hello, Node.js!", (err) => {
    if (err) {
        console.log("Error creating file:", err);
        return;
    }
    console.log("File created successfully.");

    // Read File
    fs.readFile(fileName, "utf8", (err, data) => {
        if (err) {
            console.log("Error reading file:", err);
            return;
        }
        console.log("File Content:", data);

        // Update File
        fs.appendFile(fileName, "\nWelcome to File System Module.", (err) => {
            if (err) {
                console.log("Error updating file:", err);
                return;
            }
            console.log("File updated successfully.");

            // Read Updated File
            fs.readFile(fileName, "utf8", (err, updatedData) => {
                if (err) {
                    console.log("Error reading updated file:", err);
                    return;
                }
                console.log("Updated Content:\n" + updatedData);

                // Delete File
                fs.unlink(fileName, (err) => {
                    if (err) {
                        console.log("Error deleting file:", err);
                        return;
                    }
                    console.log("File deleted successfully.");
                });
            });
        });
    });
});
