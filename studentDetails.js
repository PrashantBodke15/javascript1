const fs = require("fs");
fs.writeFile("student.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error writing to the file:", err);
    return;
  }
  console.log("File written successfully.");
});


fs.readFile("student.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading the file:", err);
    return;
  }
  console.log("File contents:", data);
});
