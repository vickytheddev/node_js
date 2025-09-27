const http = require ('http');

const user_info = [
  {
    name:"vicky",
    age:21,
    email:"vicky@gmail.com"
  },
  {
    name:"vijay",
    age:21,
    email:"vijay@gmail.com"
  },
  {
    name:"alok",
    age:21,
    email:"alok@gmail.com"
  }
]
http.createServer((req,res)=>{
  res.setHeader("Content_Type","application/json");
  res.write(JSON.stringify(user_info));
  res.end();
}).listen(3200);