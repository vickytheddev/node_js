const mysql = require('mysql2');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '23012011123',
  database: 'node_test'
});
module.exports = con;