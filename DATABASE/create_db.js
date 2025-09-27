const conn = require("./connection")
conn.connect(function(error){
  if (error) throw error;
  conn.query('CREATE DATABASE node_test', (error, result) => {
    if (error) throw error;
    console.log('Database created !');
    conn.end();
  });
});
