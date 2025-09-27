const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

const server = http.createServer((req, res) => {
    if (req.method === "GET") {
        
        res.writeHead(200, { "Content-Type": "text/html" });
        res.write(`
            <html>
                <head>
                    <title>Book Details Form</title>
                </head>
                <body style="font-family: Arial; margin: 40px;">
                    <h2>Enter Book Details</h2>
                    <form method="POST" action="/">
                        <label>Book ID:</label><br>
                        <input type="text" name="id" required><br><br>

                        <label>Title:</label><br>
                        <input type="text" name="title" required><br><br>

                        <label>Author Name:</label><br>
                        <input type="text" name="author" required><br><br>

                        <label>Publication:</label><br>
                        <input type="text" name="publication" required><br><br>

                        <button type="submit">Submit</button>
                    </form>
                </body>
            </html>
        `);
        res.end();
    } 
    else if (req.method === "POST") {
     
        let body = "";
        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
          
            const formData = querystring.parse(body);

            const bookData = {
                id: formData.id,
                title: formData.title,
                author: formData.author,
                publication: formData.publication
            };

          
            fs.readFile("book_data.json", "utf8", (err, data) => {
                let books = [];
                if (!err && data) {
                    books = JSON.parse(data);
                }
                books.push(bookData);

                fs.writeFile("book_data.json", JSON.stringify(books, null, 4), (err) => {
                    if (err) throw err;
                });
            });

            res.writeHead(200, { "Content-Type": "text/html" });
            res.write(`<h2>Book details saved successfully!</h2>
                       <a href="/">Go back</a>`);
            res.end();
        });
    }
});


server.listen(3000, () => {
    console.log("Server running at http://localhost:3000/");
});
