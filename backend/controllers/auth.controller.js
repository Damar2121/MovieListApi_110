// Auth Controller - handle registrasi, login, dan API key generation
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const User = require('../models/user.model');
const ApiKey = require('../models/apiKey.model');

const AuthController = {
    // Register user baru
    async register(req, res) {
        try {
            const { username, email, password } = req.body;

            // Validasi input
            if (!username || !email || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Username, email, dan password harus diisi'
                });
            }

            // Check apakah email sudah terdaftar
            const existingUser = await User.findByEmail(email);
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'Email sudah terdaftar'
                });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            // Create user
            const userId = await User.create(username, email, hashedPassword, 'user');

            res.status(201).json({
                success: true,
                message: 'Registrasi berhasil',
                data: {
                    id: userId,
                    username,
                    email
                }
            });
        } catch (error) {
            console.error('Error di register:', error);
            res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan saat registrasi'
            });
        }
    },

    // Login user
    async login(req, res) {
        try {
            const { email, password } = req.body;

            // Validasi input
            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Email dan password harus diisi'
                });
            }

            // Cari user berdasarkan email
            const user = await User.findByEmail(email);
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: 'Email atau password salah'
                });
            }

            // Verify password
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({
                    success: false,
                    message: 'Email atau password salah'
                });
            }

            // Generate JWT token
            const token = jwt.sign(
                {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    role: user.role
                },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );

            res.json({
                success: true,
                message: 'Login berhasil',
                data: {
                    token,
                    user: {
                        id: user.id,
                        username: user.username,
                        email: user.email,
                        role: user.role
                    }
                }
            });
        } catch (error) {
            console.error('Error di login:', error);
            res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan saat login'
            });
        }
    },

    // Generate API key untuk user yang sudah login
    async generateApiKey(req, res) {
        try {
            const userId = req.user.id; // Dari middleware verifyToken

            // Generate UUID untuk API key
            const apiKey = uuidv4();

            // Save ke database
            const apiKeyId = await ApiKey.create(userId, apiKey);

            res.status(201).json({
                success: true,
                message: 'API key berhasil dibuat',
                data: {
                    id: apiKeyId,
                    api_key: apiKey,
                    status: 'active',
                    daily_limit: 50
                }
            });
        } catch (error) {
            console.error('Error generating API key:', error);
            res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan saat membuat API key'
            });
        }
    },

    // Get API keys milik user yang login
    async getMyApiKeys(req, res) {
        try {
            const userId = req.user.id;

            const apiKeys = await ApiKey.findByUserId(userId);

            res.json({
                success: true,
                data: apiKeys
            });
        } catch (error) {
            console.error('Error getting API keys:', error);
            res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan saat mengambil API keys'
            });
        }
    }
};

module.exports = AuthController;
