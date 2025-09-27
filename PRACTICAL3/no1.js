const http = require('http');
const PORT = 3300;

const examTableHtml = 
`
<html>
<body>
  <table border='1'>
    <caption>Exam Results</caption>
    <thead>
      <tr><th>Roll No</th><th>Name</th><th>Subject</th><th>Marks</th></tr>
    </thead>
    <tbody>
      <tr><td>1</td><td>Vicky</td><td>Math</td><td>20</td></tr>
      <tr><td>2</td><td>Vijay</td><td>Physics</td><td>19</td></tr>
      <tr><td>3</td><td>Dharm</td><td>Chemistry</td><td>15</td></tr>
      <tr><td>4</td><td>Alok</td><td>Biology</td><td>17</td></tr>
      <tr><td>5</td><td>Pintu</td><td>C++</td><td>14</td></tr>
      <tr><td>6</td><td>Sandeep</td><td>Java</td><td>19</td></tr>
      <tr><td>7</td><td>Vipin</td><td>Python</td><td>14</td></tr>
    </tbody>
  </table>
</body>
</html>
`;

const server = http.createServer((req, res) => {

  if (req.url=="/") {
    res.setHeader("Content-Type","text/html");
    res.end('<h1>Home Page</h1>');
  }
  else if (req.url== '/exam') {
    res.setHeader("Content-Type","text/html");
    res.end(examTableHtml);
  }
  else {
    res.setHeader("Content-Type","text/html");
    res.end('<h2>404 Not Found</h2>');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
