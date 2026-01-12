// Middleware untuk validasi API Key dan rate limiting
const ApiKey = require('../models/apiKey.model');
const ApiUsage = require('../models/apiUsage.model');
const bcrypt = require('bcryptjs');

// Middleware untuk validasi API key
const validateApiKey = async (req, res, next) => {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
        return res.status(401).json({
            success: false,
            message: 'API key tidak ditemukan. Sertakan x-api-key di header.'
        });
    }

    try {
        // Format API key baru: id.secret
        const parts = apiKey.split('.');

        let keyData;
        let isValid = false;

        if (parts.length === 2) {
            const [id, secret] = parts;
            // Find by ID
            keyData = await ApiKey.findById(id);

            if (keyData) {
                // Verify hash
                isValid = await bcrypt.compare(secret, keyData.api_key);
            }
        }
        // Fallback untuk key lama (plaintext UUID) - Optional, tapi kita akan wipe request lama
        else {
            // Jika masih support key lama, uncomment ini:
            // keyData = await ApiKey.findByKey(apiKey);
            // isValid = !!keyData;
            isValid = false; // Force new secure keys
        }

        if (!isValid || !keyData) {
            return res.status(401).json({
                success: false,
                message: 'API key tidak valid atau sudah tidak aktif'
            });
        }

        // Simpan info API key ke request object
        req.apiKeyData = keyData;
        next();
    } catch (error) {
        console.error('Error validating API key:', error);
        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan saat validasi API key'
        });
    }
};

// Middleware untuk check rate limit (50 requests/hari)
const checkRateLimit = async (req, res, next) => {
    try {
        const apiKeyId = req.apiKeyData.id;
        const dailyLimit = req.apiKeyData.daily_limit || 50;

        // Hitung jumlah request hari ini
        const todayCount = await ApiUsage.getTodayCount(apiKeyId);

        if (todayCount >= dailyLimit) {
            return res.status(429).json({
                success: false,
                message: `Rate limit exceeded. Maximum ${dailyLimit} requests per day.`,
                limit: dailyLimit,
                used: todayCount
            });
        }

        // Simpan info usage
        req.usageInfo = {
            limit: dailyLimit,
            used: todayCount,
            remaining: dailyLimit - todayCount
        };

        next();
    } catch (error) {
        console.error('Error checking rate limit:', error);
        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan saat check rate limit'
        });
    }
};

// Middleware untuk log API usage
const logUsage = async (req, res, next) => {
    try {
        const apiKeyId = req.apiKeyData.id;
        const endpoint = req.originalUrl;
        const ipAddress = req.ip || req.connection.remoteAddress;

        // Log ke database (async, tidak perlu ditunggu)
        ApiUsage.log(apiKeyId, endpoint, ipAddress).catch(err => {
            console.error('Error logging API usage:', err);
        });

        next();
    } catch (error) {
        // Logging error tidak boleh mengganggu request
        console.error('Error in logUsage middleware:', error);
        next();
    }
};

// Gabungkan semua middleware API key menjadi satu
const apiKeyMiddleware = [validateApiKey, checkRateLimit, logUsage];

module.exports = {
    validateApiKey,
    checkRateLimit,
    logUsage,
    apiKeyMiddleware
};
