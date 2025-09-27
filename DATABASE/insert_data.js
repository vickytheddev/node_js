const conn = require("./connection");
const http = require("http");
const url = require("url");

http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html" });
  var u = url.parse(req.url, true);

  if (u.pathname === "/insert_data.js") {
    console.log(u);

    var id = u.query.id;
    var name = u.query.name;
    var brand = u.query.brand;
    var quantity = u.query.quantity;
    var price = u.query.price;

    var sql = `INSERT INTO product (Id, Name, Brand, Quantity, Price) 
               VALUES (${id}, '${name}', '${brand}', ${quantity}, ${price});`;

    conn.query(sql, (err, result) => {
      if (err) throw err;
      console.log("Data inserted successfully!");
      res.end("<h3>Data inserted successfully!</h3><a href='/'>Go Back</a>");
    });
  } 
  else {
    res.write(`
      <html>
      <head><title></title></head>
      <body>
        <form action="insert_data.js" method="GET">

          <label>Id:</label><br>
          <input type="number" name="id"/><br><br>

          <label>Name:</label><br />
          <input type="text" name="name"/><br /><br />

          <label>Brand:</label><br />
          <input type="text" name="brand"/><br /><br />

          <label>Quantity:</label><br />
          <input type="number" name="quantity"/><br /><br />

          <label>Price:</label><br />
          <input type="number" name="price"/><br /><br />

          <button type="submit">SUBMIT</button>
        </form>
      </body>
      </html>
    `);
    res.end();
  }
}).listen(3020, () => {
  console.log("Server running at http://localhost:3020");
});
