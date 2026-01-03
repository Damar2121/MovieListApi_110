// API Usage Model - untuk logging dan monitoring penggunaan API
const db = require('../config/database');

const ApiUsage = {
    // Log penggunaan API
    async log(apiKeyId, endpoint, ipAddress = null) {
        try {
            await db.query(
                'INSERT INTO api_usage (api_key_id, endpoint, ip_address) VALUES (?, ?, ?)',
                [apiKeyId, endpoint, ipAddress]
            );
        } catch (error) {
            throw error;
        }
    },

    // Get jumlah request hari ini untuk API key tertentu (untuk rate limiting)
    async getTodayCount(apiKeyId) {
        try {
            const [rows] = await db.query(
                `SELECT COUNT(*) as count 
                 FROM api_usage 
                 WHERE api_key_id = ? 
                 AND DATE(request_time) = CURDATE()`,
                [apiKeyId]
            );
            return rows[0].count;
        } catch (error) {
            throw error;
        }
    },

    // Get statistics untuk admin
    async getStats() {
        try {
            const [totalRequests] = await db.query(
                'SELECT COUNT(*) as total FROM api_usage'
            );

            const [requestsToday] = await db.query(
                'SELECT COUNT(*) as total FROM api_usage WHERE DATE(request_time) = CURDATE()'
            );

            const [topEndpoints] = await db.query(
                `SELECT endpoint, COUNT(*) as count 
                 FROM api_usage 
                 GROUP BY endpoint 
                 ORDER BY count DESC 
                 LIMIT 5`
            );

            const [recentActivity] = await db.query(
                `SELECT au.endpoint, au.request_time, au.ip_address,
                        ak.api_key, u.username
                 FROM api_usage au
                 JOIN api_keys ak ON au.api_key_id = ak.id
                 JOIN users u ON ak.user_id = u.id
                 ORDER BY au.request_time DESC
                 LIMIT 20`
            );

            return {
                totalRequests: totalRequests[0].total,
                requestsToday: requestsToday[0].total,
                topEndpoints,
                recentActivity
            };
        } catch (error) {
            throw error;
        }
    },

    // Get usage history untuk API key tertentu
    async getByApiKey(apiKeyId) {
        try {
            const [rows] = await db.query(
                `SELECT endpoint, request_time, ip_address 
                 FROM api_usage 
                 WHERE api_key_id = ? 
                 ORDER BY request_time DESC 
                 LIMIT 50`,
                [apiKeyId]
            );
            return rows;
        } catch (error) {
            throw error;
        }
    }
};

module.exports = ApiUsage;
