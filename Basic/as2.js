const http = require('http');

const server = http.createServer((req, res) => {

    res.writeHead(200, { 'Content-Type': 'text/html' });

    let currentDateTime = new Date();

    res.write(`
        <html>
            <head>
                <meta http-equiv="refresh" content="10">
                <title>Current Date and Time</title>
            </head>
            <body style="font-family: Arial; text-align: center; margin-top: 50px;">
                <h1>Current Date and Time</h1>
                <h2>${currentDateTime}</h2>
                <p>This page refreshes automatically every 10 seconds.</p>
            </body>
        </html>
    `);

    res.end();
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
});
