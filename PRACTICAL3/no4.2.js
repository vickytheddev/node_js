const fs = require ('fs');

const filePath = 'example.txt';

console.log("Start");
fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
        console.error("Error in asynchronous read:", err);
        return;
    }
    console.log("Data is :", data);
});
console.log("end");