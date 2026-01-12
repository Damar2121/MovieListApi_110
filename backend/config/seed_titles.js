// Script to seed ONLY movies (titles) without wiping users/keys
const db = require('./database');
const fs = require('fs');
const path = require('path');

async function seedTitlesOnly() {
    try {
        console.log('🎬 Memulai update database film...\n');

        // Import movie data dari CSV
        const csvPath = path.join(__dirname, '..', '..', 'Movie_Id_Titles (1).csv');

        if (!fs.existsSync(csvPath)) {
            console.error('❌ File CSV tidak ditemukan di:', csvPath);
            return;
        }

        const csvData = fs.readFileSync(csvPath, 'utf-8');
        const lines = csvData.split('\n');

        // Parse CSV
        const movieData = [];
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;

            const match = line.match(/^(\d+),(.+)$/);
            if (match) {
                const itemId = parseInt(match[1]);
                let title = match[2].trim();

                if (title.startsWith('"') && title.endsWith('"')) {
                    title = title.slice(1, -1);
                }

                movieData.push([itemId, title]);
            }
        }

        // Batch insert movies
        console.log(`📦 Ditemukan ${movieData.length} film di CSV.`);
        console.log('🧹 Membersihkan tabel titles lama...');
        await db.query('DELETE FROM titles');

        console.log('📥 Sedang mengimpor data baru...');
        if (movieData.length > 0) {
            const batchSize = 100;
            for (let i = 0; i < movieData.length; i += batchSize) {
                const batch = movieData.slice(i, i + batchSize);
                await db.query('INSERT INTO titles (item_id, title) VALUES ?', [batch]);
            }
            console.log(`✅ Sukses! ${movieData.length} film berhasil diimpor ke database.\n`);
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Error updating movies:', error);
        process.exit(1);
    }
}

seedTitlesOnly();
