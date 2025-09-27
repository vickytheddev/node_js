const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  var q = url.parse(req.url, true);
  var str = q.query.text;

  if (!str) {   
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end();
    return;
  }

  var rev_str = '';
  var len = str.length;
  for (var i = len - 1; i >= 0; i--) {
    rev_str += str.charAt(i);
  }

  console.log("reverse string is " + rev_str);
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(rev_str);
});

const PORT = 3400;
server.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});
