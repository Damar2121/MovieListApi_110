# 🎬 Movie List API - Full Stack Project

Proyek full-stack untuk mahasiswa: **Movie List API** dengan autentikasi API Key, rate limiting, dan role-based access control (User & Admin).

## 📋 Features

### Authentication & Authorization
- ✅ User registration & login (JWT-based)
- ✅ Role-based access (User & Admin)
- ✅ Generate API Keys untuk setiap user
- ✅ Protected routes dengan middleware

### API Management
- ✅ API Key validation via header `x-api-key`
- ✅ Rate limiting: **50 requests/day** per API key
- ✅ API usage logging & monitoring
- ✅ Search movie titles by title & year

### Admin Dashboard
- ✅ View all users & their API keys
- ✅ Monitor API usage statistics
- ✅ View recent API activity
- ✅ Top endpoints tracking

### Frontend
- ✅ Modern React dengan Vite
- ✅ Premium dark theme design
- ✅ Responsive & mobile-friendly
- ✅ Glassmorphism & smooth animations

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express.js
- MySQL (Database)
- JWT (Authentication)
- UUID (API Key generation)
- bcryptjs (Password hashing)

**Frontend:**
- React.js + Vite
- React Router (Routing)
- Axios (HTTP client)
- Modern CSS (No framework!)

## 📦 Prerequisites

Pastikan Anda sudah install:
- [Node.js](https://nodejs.org/) (v16 atau lebih baru)
- [MySQL](https://www.mysql.com/) (v5.7 atau lebih baru)

## 🚀 Installation & Setup

### 1. Clone atau Extract Project
```bash
cd "d:/KULIAH (PENTING)/SEMESTER 5/PWS PRAK/TUGAS AKHIR PWS"
```

### 2. Setup Database

**Buat database MySQL:**
```bash
mysql -u root -p
```

Di MySQL console:
```sql
CREATE DATABASE movie_api_db;
exit;
```

**Import schema:**
```bash
mysql -u root -p movie_api_db < backend/config/database.sql
```

Atau bisa langsung jalankan file `backend/config/database.sql` di MySQL Workbench atau phpMyAdmin.

### 3. Setup Backend

```bash
cd backend
npm install
```

**Configure environment:**
- Edit file `backend/.env` sesuaikan dengan konfigurasi MySQL Anda
- Pastikan `DB_PASSWORD` sesuai dengan password MySQL Anda

**Seed database dengan data:**
```bash
npm run seed
```

Output yang diharapkan:
```
🌱 Memulai seeding database...
👤 Seeding users...
✅ Users created (admin/admin123, john_doe/user123)
🎬 Importing movie data dari CSV...
✅ 1682 movies imported successfully!
🔑 Creating sample API keys...
✅ API keys created untuk 2 users
🎉 Seeding completed successfully!
```

**Start backend server:**
```bash
npm run dev
```

Server akan berjalan di `http://localhost:5000`

### 4. Setup Frontend

Buka terminal baru:
```bash
cd frontend
npm install
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

## 👤 Default Login Credentials

Setelah seeding, gunakan credentials berikut:

**Admin:**
- Email: `admin@movie.com`
- Password: `admin123`

**User:**
- Email: `john@example.com`
- Password: `user123`

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register      - Register user baru
POST   /api/auth/login         - Login user
POST   /api/auth/generate-key  - Generate API key (requires JWT)
GET    /api/auth/my-keys       - Get API keys milik user (requires JWT)
```

### Movie Titles (Requires API Key)
```
GET    /api/titles             - Search movies
       Query params:
       - title: Search by title (e.g., ?title=Star)
       - year: Filter by year (e.g., ?year=1995)
```

### Admin Only (Requires Admin JWT)
```
GET    /api/admin/users         - Get all users with API keys
GET    /api/admin/usage-stats   - Get API usage statistics
GET    /api/admin/usage/:apiKeyId - Get usage for specific API key
```

## 🔑 Cara Menggunakan API

### 1. Register & Login
Buat akun di frontend atau gunakan akun default.

### 2. Generate API Key
Di dashboard, klik "Generate New Key" untuk mendapatkan API key.

### 3. Gunakan API Key
Sertakan API key di header request:

**Contoh dengan cURL:**
```bash
curl -H "x-api-key: YOUR_API_KEY_HERE" \
  "http://localhost:5000/api/titles?title=Toy%20Story"
```

**Contoh dengan JavaScript (Fetch):**
```javascript
fetch('http://localhost:5000/api/titles?title=Star', {
  headers: {
    'x-api-key': 'your-api-key-here'
  }
})
.then(res => res.json())
.then(data => console.log(data));
```

**Contoh dengan Postman:**
1. Buat request GET ke `http://localhost:5000/api/titles?title=Star`
2. Di tab "Headers", tambahkan:
   - Key: `x-api-key`
   - Value: `[API key Anda]`

### 4. Rate Limiting
- Setiap API key memiliki limit **50 requests per hari**
- Jika melebihi, akan mendapat response:
```json
{
  "success": false,
  "message": "Rate limit exceeded. Maximum 50 requests per day.",
  "limit": 50,
  "used": 51
}
```

## 📂 Project Structure

```
TUGAS AKHIR PWS/
├── backend/
│   ├── config/
│   │   ├── database.js      # MySQL connection
│   │   ├── database.sql     # Database schema
│   │   └── seed.js          # Data seeder
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── titles.controller.js
│   │   └── admin.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js       # JWT verification
│   │   └── apiKey.middleware.js     # API key & rate limit
│   ├── models/
│   │   ├── user.model.js
│   │   ├── apiKey.model.js
│   │   ├── titles.model.js
│   │   └── apiUsage.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── titles.routes.js
│   │   └── admin.routes.js
│   ├── .env                 # Environment variables
│   ├── app.js               # Main Express app
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── MovieSearchPage.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── services/
│   │   │   └── apiService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   └── package.json
└── Movie_Id_Titles (1).csv  # Movie dataset
```

## 🧪 Testing

### Test Authentication
1. Buka `http://localhost:5173`
2. Login dengan credentials default
3. Generate API key di dashboard

### Test API Search
1. Di halaman "Search Movies"
2. Pilih API key
3. Coba search:
   - Judul: "Star"
   - Tahun: "1977"
   - Atau kombinasi keduanya

### Test Rate Limiting
Gunakan script ini untuk test rate limit (buat file `test-rate-limit.js`):
```javascript
const apiKey = 'YOUR_API_KEY_HERE';

async function testRateLimit() {
    for (let i = 1; i <= 55; i++) {
        const response = await fetch('http://localhost:5000/api/titles', {
            headers: { 'x-api-key': apiKey }
        });
        const data = await response.json();
        console.log(`Request ${i}:`, data.success ? 'OK' : data.message);
    }
}

testRateLimit();
```

Jalankan: `node test-rate-limit.js`

### Test Admin Dashboard
1. Login sebagai admin (`admin@movie.com`)
2. Buka halaman Admin
3. Lihat daftar users & API usage statistics

## 🎨 Features Frontend

### Login/Register Page
- Modern glassmorphism design
- Form validation
- Error handling
- Demo credentials display

### Dashboard
- API key management
- Generate unlimited API keys
- Copy to clipboard functionality
- Visual API usage info
- Usage examples

### Movie Search
- Filter by title
- Filter by year
- Real-time API usage display
- Beautiful movie cards with hover effects

### Admin Panel
- User management table
- API usage statistics
- Recent activity logs
- Top endpoints chart

## 🔒 Security Features

- ✅ Password hashing dengan bcrypt
- ✅ JWT token authentication
- ✅ API key validation
- ✅ Rate limiting per API key
- ✅ Role-based access control
- ✅ Protected routes
- ✅ Input validation

## 🐛 Troubleshooting

### Backend tidak start
- Pastikan MySQL sudah running
- Check credentials di `.env`
- Pastikan port 5000 tidak digunakan aplikasi lain

### Frontend tidak connect ke backend
- Pastikan backend sudah running
- Check `VITE_API_BASE_URL` di `frontend/.env`
- Clear browser cache & reload

### Database error saat seeding
- Pastikan database `movie_api_db` sudah dibuat
- Check file `Movie_Id_Titles (1).csv` ada di root folder
- Pastikan MySQL user punya permission yang cukup

### Rate limit tidak bekerja
- Check timezone MySQL (harus UTC atau set dengan benar)
- Pastikan `api_usage` table sudah ada

## 📝 License

Project ini dibuat untuk keperluan tugas mahasiswa.

## 👨‍💻 Author

Dibuat dengan ❤️ untuk tugas Pemrograman Web Services

---

**Happy Coding! 🚀**
