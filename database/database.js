const mysql = require("mysql2");

// create a connection
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "000000",
  database: "expenstrackerApp",
});

// connect to mysql
connection.connect((err) => {
  if (err) {
    console.error("erroe connecting to mysql:", err);
    return;
  }
  console.log("connected to mysql database.");
});

module.exports = connection;
