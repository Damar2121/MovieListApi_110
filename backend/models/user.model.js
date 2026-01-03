// User Model - untuk operasi database terkait users
const db = require('../config/database');

const User = {
    // Buat user baru
    async create(username, email, hashedPassword, role = 'user') {
        try {
            const [result] = await db.query(
                'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
                [username, email, hashedPassword, role]
            );
            return result.insertId;
        } catch (error) {
            throw error;
        }
    },

    // Cari user berdasarkan email
    async findByEmail(email) {
        try {
            const [rows] = await db.query(
                'SELECT * FROM users WHERE email = ?',
                [email]
            );
            return rows[0] || null;
        } catch (error) {
            throw error;
        }
    },

    // Cari user berdasarkan ID
    async findById(id) {
        try {
            const [rows] = await db.query(
                'SELECT id, username, email, role, created_at FROM users WHERE id = ?',
                [id]
            );
            return rows[0] || null;
        } catch (error) {
            throw error;
        }
    },

    // Get semua users (untuk admin)
    async getAll() {
        try {
            const [rows] = await db.query(
                'SELECT id, username, email, role, created_at FROM users ORDER BY created_at DESC'
            );
            return rows;
        } catch (error) {
            throw error;
        }
    }
};

module.exports = User;
