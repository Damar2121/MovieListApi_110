// Admin Routes
const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/admin.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

// Semua admin routes memerlukan JWT token dan role admin
router.get('/users', verifyToken, isAdmin, AdminController.getAllUsers);
router.get('/usage-stats', verifyToken, isAdmin, AdminController.getUsageStats);
// Get user API usage
router.get('/users/usage/:apiKeyId', verifyToken, isAdmin, AdminController.getUserApiUsage);

// Revoke API key
router.delete('/keys/:apiKeyId', verifyToken, isAdmin, AdminController.revokeApiKey);

module.exports = router;
