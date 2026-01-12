// Auth Routes
const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');
const { verifyToken } = require('../middleware/auth.middleware');

// Public routes
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

// Protected routes (memerlukan JWT token)
router.post('/generate-key', verifyToken, AuthController.generateApiKey);
router.get('/my-keys', verifyToken, AuthController.getMyApiKeys);
router.delete('/keys/:apiKeyId', verifyToken, AuthController.revokeMyKey);

module.exports = router;
