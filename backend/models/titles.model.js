// Titles Model - untuk operasi database terkait movie titles
const db = require('../config/database');

const Titles = {
    // Get all titles dengan filter optional
    async getAll(filters = {}) {
        try {
            let query = 'SELECT * FROM titles WHERE 1=1';
            const params = [];

            // Filter berdasarkan title (search)
            if (filters.title) {
                query += ' AND title LIKE ?';
                params.push(`%${filters.title}%`);
            }

            // Filter berdasarkan tahun (extract dari title)
            if (filters.year) {
                query += ' AND title LIKE ?';
                params.push(`%(${filters.year})%`);
            }

            query += ' ORDER BY item_id ASC LIMIT 100'; // Limit untuk performance

            const [rows] = await db.query(query, params);
            return rows;
        } catch (error) {
            throw error;
        }
    },

    // Create new movie title
    async create(data) {
        try {
            const sql = `INSERT INTO titles 
                (title, released_year, certificate, runtime, genre, imdb_rating, overview, director, stars, poster_url) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

            const [result] = await db.query(sql, [
                data.title,
                data.released_year,
                data.certificate,
                data.runtime,
                data.genre,
                data.imdb_rating,
                data.overview,
                data.director,
                data.stars,
                data.poster_url
            ]);
            return result.insertId;
        } catch (error) {
            throw error;
        }
    },

    // Get single title by ID
    async findById(itemId) {
        try {
            const [rows] = await db.query(
                'SELECT * FROM titles WHERE item_id = ?',
                [itemId]
            );
            return rows[0] || null;
        } catch (error) {
            throw error;
        }
    }
};

module.exports = Titles;
