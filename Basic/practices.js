const http = require("http");
const server = http.createServer((req, res) => {
  console.log(req.url, req.method);
  if(req.url==='/home'){
    res.write('<h1>Welcome to home.</h1>');
    return res.end();
  }
  else if(req.url==='/men'){
    res.write('<h1>Welcome to men.</h1>');
    return res.end();
  }
  else if(req.url==='/women'){
    res.write('<h1>Welcome to Women.</h1>');
    return res.end();
  }
  else if(req.url==='/kid'){
    res.write('<h1>Welcome to Kid.</h1>');
    return res.end();
  }
  else if(req.url==='/cart'){
    res.write('<h1>Welcome to Cart.</h1>');
    return res.end();
  }
  res.write(`
    <html>
    <head>
      <title>Document</title>
    </head>
    <body>
      <head>
        <nav>
          <ul>
            <li><a href="/home">HOME</a></li>
            <li><a href="/men">MEN</a></li>
            <li><a href="/women">WOMEN</a></li>
            <li><a href="/kid">KID</a></li>
            <li><a href="/cart">CART</a></li>
          </ul>
        </nav>
      </head>
    </body>
    </html>
    `);
  res.end();
});
const PORT = 3100;
server.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});
