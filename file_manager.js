const fs = require("fs");
const path = require("path");

const command = process.argv[2];
const fileName = process.argv[3];
const filePath = path.join(__dirname, fileName);

switch (command) {
    case "create":
        fs.writeFile(filePath, "This is a sample file.", (err) => {
            if (err) {
                console.log("Error creating file:", err.message);
                return;
            }
            console.log("File created successfully.");
        });
        break;

    case "read":
        fs.readFile(filePath, "utf8", (err, data) => {
            if (err) {
                console.log("Error reading file:", err.message);
                return;
            }
            console.log("File Content:");
            console.log(data);
        });
        break;

    case "update":
        fs.appendFile(filePath, "\nThis line was added later.", (err) => {
            if (err) {
                console.log("Error updating file:", err.message);
                return;
            }
            console.log("File updated successfully.");
        });
        break;

    case "delete":
        fs.unlink(filePath, (err) => {
            if (err) {
                console.log("Error deleting file:", err.message);
                return;
            }
            console.log("File deleted successfully.");
        });
        break;

    case "list":
        fs.readdir(__dirname, (err, files) => {
            if (err) {
                console.log("Error listing files:", err.message);
                return;
            }

            console.log("Files in Current Directory:");
            files.forEach(file => console.log(file));
        });
        break;

    default:
        console.log("Invalid Command!");
        console.log("Usage:");
        console.log("node file_manager.js create sample.txt");
        console.log("node file_manager.js read sample.txt");
        console.log("node file_manager.js update sample.txt");
        console.log("node file_manager.js delete sample.txt");
        console.log("node file_manager.js list");
}
