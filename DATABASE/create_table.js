const conn = require("./connection");
conn.connect(function(error){
  if (error) throw error;

  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS Product (
      Id INT AUTO_INCREMENT PRIMARY KEY,
      Name VARCHAR(100) NOT NULL,
      Brand VARCHAR(100) NOT NULL,
      Quantity INT NOT NULL,
      Price DECIMAL(10,2) NOT NULL
    )
  `;
  conn.query(createTableQuery, (error, result) => {
    if (error) throw error;
    console.log('Product table created successfully!');
  });
  conn.end();
});
