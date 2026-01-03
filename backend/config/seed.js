// Seed data untuk database
const db = require('./database');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

async function seedDatabase() {
    try {
        console.log('🌱 Memulai seeding database...\n');

        // 1. Seed admin user
        console.log('👤 Seeding users...');
        const hashedAdminPassword = await bcrypt.hash('admin123', 10);
        const hashedUserPassword = await bcrypt.hash('user123', 10);

        await db.query('DELETE FROM users'); // Clear existing data
        await db.query(`
            INSERT INTO users (username, email, password, role) VALUES
            ('admin', 'admin@movie.com', ?, 'admin'),
            ('john_doe', 'john@example.com', ?, 'user'),
            ('jane_smith', 'jane@example.com', ?, 'user')
        `, [hashedAdminPassword, hashedUserPassword, hashedUserPassword]);
        console.log('✅ Users created (admin/admin123, john_doe/user123, jane_smith/user123)\n');

        // 2. Import movie data dari CSV
        console.log('🎬 Importing movie data dari CSV...');
        const csvPath = path.join(__dirname, '..', '..', 'Movie_Id_Titles (1).csv');

        if (!fs.existsSync(csvPath)) {
            console.error('❌ File CSV tidak ditemukan di:', csvPath);
            return;
        }

        const csvData = fs.readFileSync(csvPath, 'utf-8');
        const lines = csvData.split('\n');

        // Skip header line
        const movieData = [];
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;

            // Parse CSV dengan handle untuk title yang ada koma di dalamnya
            const match = line.match(/^(\d+),(.+)$/);
            if (match) {
                const itemId = parseInt(match[1]);
                let title = match[2].trim();

                // Remove quotes jika ada
                if (title.startsWith('"') && title.endsWith('"')) {
                    title = title.slice(1, -1);
                }

                movieData.push([itemId, title]);
            }
        }

        // Batch insert movies
        await db.query('DELETE FROM titles'); // Clear existing data

        if (movieData.length > 0) {
            // Insert dalam batch untuk performa lebih baik
            const batchSize = 100;
            for (let i = 0; i < movieData.length; i += batchSize) {
                const batch = movieData.slice(i, i + batchSize);
                await db.query('INSERT INTO titles (item_id, title) VALUES ?', [batch]);
            }
            console.log(`✅ ${movieData.length} movies imported successfully!\n`);
        }

        // 3. Create sample API keys untuk test users
        console.log('🔑 Creating sample API keys...');
        const { v4: uuidv4 } = require('uuid');

        await db.query('DELETE FROM api_keys'); // Clear existing data

        const [users] = await db.query('SELECT id FROM users WHERE role = "user"');
        for (const user of users) {
            const apiKey = uuidv4();
            await db.query(
                'INSERT INTO api_keys (user_id, api_key, status, daily_limit) VALUES (?, ?, "active", 50)',
                [user.id, apiKey]
            );
        }
        console.log(`✅ API keys created untuk ${users.length} users\n`);

        console.log('🎉 Seeding completed successfully!\n');
        console.log('📝 Login credentials:');
        console.log('   Admin: admin@movie.com / admin123');
        console.log('   User: john@example.com / user123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
