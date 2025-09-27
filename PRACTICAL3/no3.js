const textProcessing = require('./TextProcessing');

const filePath = 'file1.txt';

console.log("Words:", textProcessing.countWords(filePath));
console.log("Lines:", textProcessing.countLines(filePath));
console.log("Characters:", textProcessing.countCharacters(filePath));
