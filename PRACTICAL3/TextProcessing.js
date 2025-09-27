const fs = require('fs');

const data = fs.readFileSync('file1.txt', 'utf8');

function countWords() {
  return data.trim().split(/\s+/).length;
}

function countLines() {
  return data.split(/\r?\n/).length;
}

function countCharacters() {
  return data.length;
}

module.exports = { countWords, countLines, countCharacters };
