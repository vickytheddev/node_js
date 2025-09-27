const http = require('http');
const server = http.createServer((req,res)=>{
    res.setHeader("Content-Type","text/html");
    res.write("<h2>Hello this is my first server.</h2>");
    res.end("My name is vicky."); 
});

const PORT =3000;

server.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
});