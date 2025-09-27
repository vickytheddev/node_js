const conn = require ("./connection");
conn.connect(function(error){
  if (error) throw error;
  console.log("Connected to MySQL successfully!");
  conn.end();
});