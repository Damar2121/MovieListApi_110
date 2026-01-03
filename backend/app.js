// Main Express Application
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Import routes
const authRoutes = require('./routes/auth.routes');
const titlesRoutes = require('./routes/titles.routes');
const adminRoutes = require('./routes/admin.routes');

// Middleware
app.use(cors()); // Enable CORS untuk frontend
app.use(express.json()); // Parse JSON body
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/titles', titlesRoutes);
app.use('/api/admin', adminRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Movie List API Server',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            titles: '/api/titles',
            admin: '/api/admin'
        }
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        message: 'Terjadi kesalahan pada server',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint tidak ditemukan'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
    console.log(`📚 API Documentation:`);
    console.log(`   - Auth: http://localhost:${PORT}/api/auth`);
    console.log(`   - Titles: http://localhost:${PORT}/api/titles`);
    console.log(`   - Admin: http://localhost:${PORT}/api/admin`);
});

module.exports = app;
