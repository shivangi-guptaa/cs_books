const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || 'Shivi@21',
  database: process.env.DB_NAME || 'mca_books',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
