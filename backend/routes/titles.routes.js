// Titles Routes
const express = require('express');
const router = express.Router();
const TitlesController = require('../controllers/titles.controller');
const { apiKeyMiddleware } = require('../middleware/apiKey.middleware');

// Semua routes memerlukan API key
router.get('/', apiKeyMiddleware, TitlesController.searchMovies);

module.exports = router;
