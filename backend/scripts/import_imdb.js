const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const db = require('../config/database');

async function importImdbData() {
    console.log('Starting IMDB data import...');

    // 1. Recreate Table with New Schema
    try {
        console.log('Recreating table schema...');
        await db.query('DROP TABLE IF EXISTS titles');

        const createTableQuery = `
            CREATE TABLE titles (
                item_id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                released_year VARCHAR(10),
                certificate VARCHAR(20),
                runtime VARCHAR(20),
                genre TEXT,
                imdb_rating FLOAT,
                overview TEXT,
                meta_score INT,
                director VARCHAR(100),
                stars TEXT,
                poster_url TEXT,
                no_of_votes INT,
                gross VARCHAR(50),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        await db.query(createTableQuery);
        console.log('Table `titles` recreated successfully.');

    } catch (error) {
        console.error('Error recreating table:', error);
        process.exit(1);
    }

    // 2. Read and Insert Data
    const results = [];
    const csvPath = path.join(__dirname, '../../imdb_top_1000.csv');

    fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', async () => {
            console.log(`Parsed ${results.length} rows from CSV.`);

            let successCount = 0;
            let errorCount = 0;

            console.log('Inserting data into database...');

            for (const row of results) {
                try {
                    // Combine stars into one string
                    const stars = [row.Star1, row.Star2, row.Star3, row.Star4]
                        .filter(Boolean)
                        .join(', ');

                    // Clean numeric fields
                    const year = row.Released_Year ? row.Released_Year.toString() : null;
                    const rating = parseFloat(row.IMDB_Rating) || 0;
                    const metaScore = parseInt(row.Meta_score) || null;
                    const votes = parseInt(row.No_of_Votes) || 0;

                    const sql = `
                        INSERT INTO titles 
                        (poster_url, title, released_year, certificate, runtime, genre, imdb_rating, overview, meta_score, director, stars, no_of_votes, gross) 
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    `;

                    await db.query(sql, [
                        row.Poster_Link,
                        row.Series_Title,
                        year,
                        row.Certificate,
                        row.Runtime,
                        row.Genre,
                        rating,
                        row.Overview,
                        metaScore,
                        row.Director,
                        stars,
                        votes,
                        row.Gross
                    ]);

                    successCount++;
                    if (successCount % 100 === 0) process.stdout.write('.');

                } catch (err) {
                    console.error(`\nFailed to insert ${row.Series_Title}:`, err.message);
                    errorCount++;
                }
            }

            console.log(`\n\nImport complete!`);
            console.log(`Success: ${successCount}`);
            console.log(`Errors: ${errorCount}`);
            process.exit(0);
        });
}

// Run the function
importImdbData();
