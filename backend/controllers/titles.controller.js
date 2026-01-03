// Titles Controller - handle search movie titles
const Titles = require('../models/titles.model');

const TitlesController = {
    // Search movies berdasarkan title dan/atau year
    async searchMovies(req, res) {
        try {
            const { title, year } = req.query;

            // Build filters object
            const filters = {};
            if (title) filters.title = title;
            if (year) filters.year = year;

            // Get movies dari database
            const movies = await Titles.getAll(filters);

            // Response dengan info API usage
            res.json({
                success: true,
                data: movies,
                count: movies.length,
                usage: req.usageInfo // Dari middleware
            });
        } catch (error) {
            console.error('Error searching movies:', error);
            res.status(500).json({
                success: false,
                message: 'Terjadi kesalahan saat mencari movie'
            });
        }
    }
};

module.exports = TitlesController;
