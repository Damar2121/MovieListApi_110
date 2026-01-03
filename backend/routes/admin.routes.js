// Admin Routes
const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/admin.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

// Semua admin routes memerlukan JWT token dan role admin
router.get('/users', verifyToken, isAdmin, AdminController.getAllUsers);
router.get('/usage-stats', verifyToken, isAdmin, AdminController.getUsageStats);
router.get('/usage/:apiKeyId', verifyToken, isAdmin, AdminController.getUserApiUsage);

module.exports = router;
