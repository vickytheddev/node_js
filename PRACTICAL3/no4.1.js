const fs = require ('fs');

const filePath = 'example.txt';

console.log("Start");
    const data = fs.readFileSync(filePath, 'utf8'); 
    console.log("Data is :", data);
console.log("end");
