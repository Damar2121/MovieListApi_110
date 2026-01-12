const axios = require('axios');
const fs = require('fs');
const path = require('path');

// ==============================================================================
// CONFIGURATION
// ==============================================================================
// 1. DAFTAR dulu di https://www.themoviedb.org/signup (Gratis & Cepat)
// 2. Minta API Key di https://www.themoviedb.org/settings/api
// 3. Paste API Key Anda di bawah ini:
const API_KEY = 'MASUKKAN_KEY_TMDB_ANDA_DISINI';
// ==============================================================================

const START_YEAR = 2010;
const END_YEAR = 2025;
const MOVIES_PER_YEAR = 10; // Ambil 10 film terpopuler per tahun
const OUTPUT_FILE = path.join(__dirname, '../../imdb_top_1000.csv');

// URL Base
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://media.themoviedb.org/t/p/original';

// Fungsi Helper untuk format CSV
const escapeCsv = (text) => {
    if (!text) return '';
    const str = String(text).replace(/"/g, '""'); // Escape double quotes
    return `"${str}"`;
};

async function fetchMovies() {
    if (API_KEY === 'MASUKKAN_KEY_TMDB_ANDA_DISINI') {
        console.error('❌ ERROR: Anda belum memasukkan API Key TMDB!');
        console.error('   Silakan buka file ini (backend/scripts/fetch_tmdb_data.js) dan isi API_KEY.');
        process.exit(1);
    }

    console.log(`🎬 Memulai pengambilan data film (${START_YEAR} - ${END_YEAR})...`);
    console.log(`   Target: ${OUTPUT_FILE}`);

    // Baca header CSV yang sudah ada (untuk referensi) atau buat baru jika tidak ada
    // Format: Poster_Link,Series_Title,Released_Year,Certificate,Runtime,Genre,IMDB_Rating,Overview,Meta_score,Director,Star1,Star2,Star3,Star4,No_of_Votes,Gross

    let newMovies = [];

    for (let year = START_YEAR; year <= END_YEAR; year++) {
        try {
            console.log(`   Fetching ${year}...`);
            const response = await axios.get(`${BASE_URL}/discover/movie`, {
                params: {
                    api_key: API_KEY,
                    primary_release_year: year,
                    sort_by: 'popularity.desc',
                    'vote_count.gte': 500, // Minimal ada voters biar valid
                    page: 1
                }
            });

            const results = response.data.results.slice(0, MOVIES_PER_YEAR);

            for (const movie of results) {
                // Fetch detail untuk dapat runtime, director, cast
                const detailRes = await axios.get(`${BASE_URL}/movie/${movie.id}`, {
                    params: { api_key: API_KEY, append_to_response: 'credits,release_dates' }
                });
                const details = detailRes.data;
                const credits = details.credits;

                // Extract Fields
                const posterLink = details.poster_path ? `${IMAGE_BASE_URL}${details.poster_path}` : '';
                const title = details.title;
                const releasedYear = details.release_date ? details.release_date.split('-')[0] : year;

                // Certificate (Rating Usia)
                let certificate = '';
                const usRelease = details.release_dates.results.find(r => r.iso_3166_1 === 'US');
                if (usRelease) {
                    const cert = usRelease.release_dates.find(d => d.certification);
                    if (cert) certificate = cert.certification;
                }

                const runtime = details.runtime ? `${details.runtime} min` : '';
                const genres = details.genres.map(g => g.name).join(', ');
                const rating = details.vote_average.toFixed(1);
                const overview = details.overview;
                const metaScore = ''; // TMDB jarang ada metascore, kosongkan

                // Crew
                const director = credits.crew.find(c => c.job === 'Director')?.name || '';
                const stars = credits.cast.slice(0, 4).map(c => c.name);

                const votes = details.vote_count;
                const gross = details.revenue ? details.revenue.toLocaleString('en-US') : '';

                // Format Line
                const csvLine = [
                    escapeCsv(posterLink),
                    escapeCsv(title),
                    releasedYear,
                    certificate,
                    runtime,
                    escapeCsv(genres),
                    rating,
                    escapeCsv(overview),
                    metaScore,
                    escapeCsv(director),
                    escapeCsv(stars[0] || ''),
                    escapeCsv(stars[1] || ''),
                    escapeCsv(stars[2] || ''),
                    escapeCsv(stars[3] || ''),
                    votes,
                    escapeCsv(gross)
                ].join(',');

                newMovies.push(csvLine);
            }

        } catch (error) {
            console.error(`❌ Error fetching ${year}:`, error.message);
        }
    }

    // Append to file
    if (newMovies.length > 0) {
        fs.appendFileSync(OUTPUT_FILE, '\n' + newMovies.join('\n'));
        console.log(`✅ Berhasil menambahkan ${newMovies.length} film baru ke ${OUTPUT_FILE}`);
        console.log('   Sekarang jalankan: node backend/scripts/import_imdb.js untuk update database.');
    } else {
        console.log('⚠️ Tidak ada data baru yang ditambahkan.');
    }
}

fetchMovies();
