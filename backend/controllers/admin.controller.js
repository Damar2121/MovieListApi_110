// Admin Controller - handle admin operations
const User = require('../models/user.model');
const ApiKey = require('../models/apiKey.model');
const ApiUsage = require('../models/apiUsage.model');

const AdminController = {
    // Get semua users beserta API keys mereka
    async getAllUsers(req, res) {
        try {
            const users = await User.getAll();

            // Untuk setiap user, ambil API keys mereka
            const usersWithKeys = await Promise.all(
                users.map(async (user) => {
                    const apiKeys = await ApiKey.findByUserId(user.id);
                    return {
                        ...user,
                        api_keys: apiKeys
                    };
                })
            );

            res.json({
                success: true,
                data: usersWithKeys,
                count: usersWithKeys.length
            });
        } catch (error) {
            console.error('Error getting all users:', error);
            res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan saat mengambil data users'
            });
        }
    },

    // Get API usage statistics
    async getUsageStats(req, res) {
        try {
            const stats = await ApiUsage.getStats();

            res.json({
                success: true,
                data: stats
            });
        } catch (error) {
            console.error('Error getting usage stats:', error);
            res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan saat mengambil statistik'
            });
        }
    },

    // Get usage untuk specific API key
    async getUserApiUsage(req, res) {
        try {
            const { apiKeyId } = req.params;

            const usage = await ApiUsage.getByApiKey(apiKeyId);
            const todayCount = await ApiUsage.getTodayCount(apiKeyId);

            res.json({
                success: true,
                data: {
                    usage_history: usage,
                    today_count: todayCount
                }
            });
        } catch (error) {
            console.error('Error getting user API usage:', error);
            res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan saat mengambil usage data'
            });
        }
    },

    // Revoke API key user
    async revokeApiKey(req, res) {
        try {
            const { apiKeyId } = req.params;

            await ApiKey.deactivate(apiKeyId);

            res.json({
                success: true,
                message: 'API key berhasil dinonaktifkan'
            });
        } catch (error) {
            console.error('Error revoking API key:', error);
            res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan saat revoke API key'
            });
        }
    }
};

module.exports = AdminController;
