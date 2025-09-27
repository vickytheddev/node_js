const http = require("http");
const url = require("url");

http.createServer((req, res) => {
  const u1 = url.parse(req.url, true);

  if (u1.pathname === "/form2.js") {
    const data = u1.query.t1;
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write(`You have entered: ${data}`);
    res.end();
  }
  else {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write(`
      <form action="form2.js" method="get">
        Name:<input type="text" name="t1"><br>
        <input type="submit" value="submit" name="submit">
      </form>
    `);
    res.end();
  }
}).listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
