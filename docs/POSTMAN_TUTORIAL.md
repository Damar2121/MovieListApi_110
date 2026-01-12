# 🚀 Tutorial Testing API dengan Postman

Panduan lengkap cara menguji Movie List API menggunakan Postman.

## 📋 Persiapan

1.  Pastikan **Backend Server** menyala (`npm run dev` di folder backend).
2.  Base URL API Anda adalah: `http://localhost:5000`.

---

## 1️⃣ Langkah 1: Login & Dapatkan Token (Opsional)

Jika Anda belum punya API Key, Anda harus login dulu untuk membuatnya.

*   **Method**: `POST`
*   **URL**: `http://localhost:5000/api/auth/register` (Untuk akun baru) atau `/login`
*   **Body** (pilih `raw` -> `JSON`):
    ```json
    {
        "username": "damar_test",
        "email": "damar@test.com",
        "password": "password123",
        "role": "user"
    }
    ```
*   **Klik Send**. Anda akan mendapatkan `token`. Copy token ini!

---

## 2️⃣ Langkah 2: Generate API Key

*   **Method**: `POST`
*   **URL**: `http://localhost:5000/api/auth/generate-key`
*   **Headers**:
    *   Key: `Authorization`
    *   Value: `Bearer [PASTE_TOKEN_ANDA_DISINI]`
*   **Body**: Kosongkan.
*   **Klik Send**.
*   **PENTING**: Server akan membalas dengan API Key rahasia (contoh: `15.a9b8c7...`).
    *   **COPY API KEY INI SEKARANG JUGA!** Anda tidak akan bisa melihatnya lagi.

---

## 3️⃣ Langkah 3: Test Mengambil Data Film (Tanpa Login)

Sekarang Anda bisa mencari film apa saja menggunakan API Key tersebut.

*   **Method**: `GET`
*   **URL**: `http://localhost:5000/api/titles`
*   **Headers**:
    *   Key: `x-api-key`
    *   Value: `[PASTE_API_KEY_ANDA_DISINI]` (Contoh: `15.a9b8c7...`)
*   **Params** (Tab Params di sebelah Headers):
    *   Key: `title`, Value: `Batman` (Opsional, untuk cari judul)
    *   Key: `year`, Value: `2022` (Opsional, filter tahun)

*   **Klik Send**.

### 🎉 Contoh Response Sukses:

```json
{
    "success": true,
    "count": 1,
    "data": [
        {
            "item_id": 1007,
            "title": "The Batman",
            "released_year": "2022",
            "certificate": "PG-13",
            "runtime": "176 min",
            "genre": "Action, Crime, Drama",
            "imdb_rating": 7.8,
            "overview": "When a sadistic serial killer begins murdering...",
            "director": "Matt Reeves",
            "stars": "Robert Pattinson, Zoë Kravitz...",
            "poster_url": "https://m.media-amazon.com/images/M/MV5BMDdmMTBiNTYtMDIzNi00NGVlLWIzMDYtZTk3MTQ3NGQxZGEwXkEyXkFqcGdeQXVyMzMwOTU5MDk@._V1_.jpg",
            "gross": "369,000,000"
        }
    ],
    "usage": {
        "limit": 50,
        "remaining": 49
    }
}
```

---

## ❌ Testing Error (Coba Ini Juga)

1.  **Tanpa API Key**: Hapus header `x-api-key` dan Send. -> Harusnya error `401 Unauthorized`.
2.  **API Key Salah**: Ubah huruf di API Key dan Send. -> Harusnya error `403 Forbidden`.
3.  **Limit Habis**: Spam tombol Send > 50 kali. -> Harusnya error `429 Too Many Requests`.

Selamat mencoba! 🧪
