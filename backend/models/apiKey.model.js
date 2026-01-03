// API Key Model - untuk operasi database terkait API keys
const db = require('../config/database');

const ApiKey = {
    // Buat API key baru
    async create(userId, apiKey) {
        try {
            const [result] = await db.query(
                'INSERT INTO api_keys (user_id, api_key, status, daily_limit) VALUES (?, ?, "active", 50)',
                [userId, apiKey]
            );
            return result.insertId;
        } catch (error) {
            throw error;
        }
    },

    // Cari API key berdasarkan key string
    async findByKey(apiKey) {
        try {
            const [rows] = await db.query(
                `SELECT ak.*, u.username, u.email, u.role 
                 FROM api_keys ak 
                 JOIN users u ON ak.user_id = u.id 
                 WHERE ak.api_key = ? AND ak.status = "active"`,
                [apiKey]
            );
            return rows[0] || null;
        } catch (error) {
            throw error;
        }
    },

    // Get API keys berdasarkan user ID
    async findByUserId(userId) {
        try {
            const [rows] = await db.query(
                'SELECT id, api_key, status, daily_limit, created_at FROM api_keys WHERE user_id = ? ORDER BY created_at DESC',
                [userId]
            );
            return rows;
        } catch (error) {
            throw error;
        }
    },

    // Get semua API keys dengan info user (untuk admin)
    async getAll() {
        try {
            const [rows] = await db.query(
                `SELECT ak.id, ak.api_key, ak.status, ak.daily_limit, ak.created_at,
                        u.id as user_id, u.username, u.email
                 FROM api_keys ak
                 JOIN users u ON ak.user_id = u.id
                 ORDER BY ak.created_at DESC`
            );
            return rows;
        } catch (error) {
            throw error;
        }
    },

    // Deactivate API key
    async deactivate(apiKeyId) {
        try {
            await db.query(
                'UPDATE api_keys SET status = "inactive" WHERE id = ?',
                [apiKeyId]
            );
        } catch (error) {
            throw error;
        }
    }
};

module.exports = ApiKey;
