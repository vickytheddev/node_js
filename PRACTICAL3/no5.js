const fs = require("fs");
const path = require("path");

const fileName = "file_info.txt";
const logFile = "file_log.txt";
const content = "This is a sample file containing some text.\n";

fs.writeFileSync(fileName, content, "utf8");

fs.stat(fileName, (err, stats) => {
  if (err) {
    console.error("Error reading file stats:", err);
    return;
  }

  const logData = `
  File Name: ${path.basename(fileName)}
  File Size: ${stats.size} bytes
  File Created At: ${stats.birthtime}
  File Modified At: ${stats.mtime}
  `;

  fs.appendFile(logFile, logData, (err) => {
    if (err) {
      console.error("Error writing log file:", err);
    } else {
      console.log("File info logged successfully in", logFile);
    }
  });
});
