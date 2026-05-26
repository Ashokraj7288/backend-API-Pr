const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'NewPass123!',
    database: 'user_management'
}).promise();



module.exports = db;
