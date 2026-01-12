const fs = require('fs');
const path = require('path');

const OUTPUT_FILE = path.join(__dirname, '../../imdb_top_1000.csv');

// Data Film Curated (2020-2024)
// Format sesuai CSV: Poster_Link,Series_Title,Released_Year,Certificate,Runtime,Genre,IMDB_Rating,Overview,Meta_score,Director,Star1,Star2,Star3,Star4,No_of_Votes,Gross
const newMovies = [
    // 2024
    `"https://m.media-amazon.com/images/M/MV5BN2QyZGU4ZDctOWMzMy00NTc5LThlOGQtODhmNDI1NmY5YzAwXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_.jpg",Dune: Part Two,2024,PG-13,166 min,"Action, Adventure, Drama",8.6,"Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",79,Denis Villeneuve,Timothée Chalamet,Zendaya,Rebecca Ferguson,Javier Bardem,450000,"276,000,000"`,

    // 2023
    `"https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_.jpg",Oppenheimer,2023,R,180 min,"Biography, Drama, History",8.4,"The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",88,Christopher Nolan,Cillian Murphy,Emily Blunt,Matt Damon,Robert Downey Jr.,780000,"326,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzAsODIFMO00NGMzLeJjUzItYjQ3OTVkNzAzZFRlXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_.jpg",Barbie,2023,PG-13,114 min,"Adventure, Comedy, Fantasy",6.9,"Barbie suffers a crisis that leads her to question her world and her existence.",80,Greta Gerwig,Margot Robbie,Ryan Gosling,Issa Rae,Kate McKinnon,550000,"636,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BMzI0NmTMzYtMjI3NC00MTdmLTlhZTMtNzc0MzUyYzBlOTEzXkEyXkFqcGdeQXVyMTAxNzQ1NzI@._V1_.jpg",Spider-Man: Across the Spider-Verse,2023,PG,140 min,"Animation, Action, Adventure",8.6,"Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",86,Joaquim Dos Santos,Shameik Moore,Hailee Steinfeld,Brian Tyree Henry,Luna Lauren Velez,600000,"381,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BNDIzMTk4NDYtMjg5OS00ZGI0LWJhZDYtMzdmZGY1YWU5ZGNkXkEyXkFqcGdeQXVyMjFkMjhEdA@@._V1_.jpg",Killers of the Flower Moon,2023,R,206 min,"Crime, Drama, History",7.6,"When oil is discovered in 1920s Oklahoma under Osage Nation land, the Osage people are murdered one by one - until the FBI steps in to unravel the mystery.",89,Martin Scorsese,Leonardo DiCaprio,Robert De Niro,Lily Gladstone,Jesse Plemons,220000,"67,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BNjQwZDIyNjAtZGQxMC00YjczLWI0OTctNDVjOThkYmM3ODMyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg",Poor Things,2023,R,141 min,"Comedy, Drama, Romance",8.0,"The incredible tale and fantastical evolution of Bella Baxter, a young woman brought back to life by the brilliant and unorthodox scientist Dr. Godwin Baxter.",87,Yorgos Lanthimos,Emma Stone,Mark Ruffalo,Willem Dafoe,Ramy Youssef,200000,"34,000,000"`,

    // 2022
    `"https://m.media-amazon.com/images/M/MV5BMDdmMTBiNTYtMDIzNi00NGVlLWIzMDYtZTk3MTQ3NGQxZGEwXkEyXkFqcGdeQXVyMzMwOTU5MDk@._V1_.jpg",The Batman,2022,PG-13,176 min,"Action, Crime, Drama",7.8,"When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption and question his family's involvement.",72,Matt Reeves,Robert Pattinson,Zoë Kravitz,Jeffrey Wright,Colin Farrell,760000,"369,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BYcwQZNjYtMmUxMS00ZGEzLWEyMjUtNjNjMWU1MGJkZTU0XkEyXkFqcGdeQXVyMTQyMTMwOTk0._V1_.jpg",Top Gun: Maverick,2022,PG-13,130 min,"Action, Drama",8.3,"After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN's elite graduates on a mission that demands the ultimate sacrifice.",78,Joseph Kosinski,Tom Cruise,Jennifer Connelly,Miles Teller,Val Kilmer,680000,"718,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BYjhiNjBlODctY2ZiOC00YjVlLWFlNzAtNTVhNzM1YjI1NzMxXkEyXkFqcGdeQXVyMjQxNTE1MDA@._V1_.jpg",Avatar: The Way of Water,2022,PG-13,192 min,"Action, Adventure, Fantasy",7.6,"Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na'vi race to protect their home.",67,James Cameron,Sam Worthington,Zoe Saldana,Sigourney Weaver,Stephen Lang,500000,"684,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BYTdiOTIyZTQtNmQ1OS00NjZlLWIyMTgtYzk5Y2M3ZDVmMDk1XkEyXkFqcGdeQXVyMTAzMDg4NzE0._V1_.jpg",Everything Everywhere All At Once,2022,R,139 min,"Action, Adventure, Comedy",7.8,"A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save the existence by exploring other universes and connecting with the lives she could have led.",81,Daniel Kwan,Michelle Yeoh,Stephanie Hsu,Jamie Lee Curtis,Ke Huy Quan,530000,"77,000,000"`,

    // 2021
    `"https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_.jpg",Spider-Man: No Way Home,2021,PG-13,148 min,"Action, Adventure, Fantasy",8.2,"With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear, forcing Peter to discover what it truly means to be Spider-Man.",71,Jon Watts,Tom Holland,Zendaya,Benedict Cumberbatch,Jacob Batalon,870000,"804,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BN2FjNmEyNGEtMTFkZC00YWZjLWIwMDAtNWU5ODgwY2JlNDI0XkEyXkFqcGdeQXVyNTA3MTU2MjE@._V1_.jpg",Dune,2021,PG-13,155 min,"Action, Adventure, Drama",8.0,"A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions of a dark future.",74,Denis Villeneuve,Timothée Chalamet,Rebecca Ferguson,Zendaya,Oscar Isaac,760000,"108,000,000"`,

    // 2019
    `"https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_.jpg",Joker,2019,R,122 min,"Crime, Drama, Thriller",8.4,"In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime.",59,Todd Phillips,Joaquin Phoenix,Robert De Niro,Zazie Beetz,Frances Conroy,1400000,"335,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_.jpg",Parasite,2019,R,132 min,"Drama, Thriller",8.5,"Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",96,Bong Joon Ho,Kang-ho Song,Sun-kyun Lee,Yeo-jeong Cho,Woo-sik Choi,900000,"53,000,000"`,
    `"https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_.jpg",Avengers: Endgame,2019,PG-13,181 min,"Action, Adventure, Drama",8.4,"After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",78,Anthony Russo,Robert Downey Jr.,Chris Evans,Mark Ruffalo,Chris Hemsworth,1200000,"858,000,000"`,

];


console.log(`🎬 Menambahkan ${newMovies.length} film populer (2019-2024) ke dataset...`);

try {
    const dataToAppend = '\n' + newMovies.join('\n');
    fs.appendFileSync(OUTPUT_FILE, dataToAppend);
    console.log(`✅ Berhasil menambahkan ${newMovies.length} baris data ke ${OUTPUT_FILE}`);
    console.log('👉 Sekarang jalankan: node backend/scripts/import_imdb.js');
} catch (error) {
    console.error('❌ Gagal menulis file:', error);
}
