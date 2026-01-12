// Database connection configuration menggunakan mysql2
const mysql = require('mysql2');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

// Buat connection pool untuk performa yang lebih baik
const pool = mysql.createPool({
    host: process.env.DB_HOST === 'localhost' ? '127.0.0.1' : process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Export promise-based pool untuk async/await
const promisePool = pool.promise();

// Test koneksi database
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Error koneksi ke database:', err.message);
        return;
    }
    console.log('✅ Database terkoneksi dengan sukses!');
    connection.release();
});

module.exports = promisePool;
