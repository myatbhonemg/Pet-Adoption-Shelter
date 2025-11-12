const mysql = require("mysql2");

const pool = mysql.createPool({
    host: 'localhost',
    user: "root",
    password: "",
    database: "adoption_db"
});

module.exports = pool.promise();