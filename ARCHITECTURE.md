# 📐 Dokumentasi Arsitektur Sistem - Movie List API

## 🏗️ General Architecture Overview

Sistem Movie List API menggunakan arsitektur **3-Tier** modern yang memisahkan Presentation Layer (Frontend), Business Logic Layer (Backend), dan Data Access Layer (Database). Sistem ini dirancang untuk skalabilitas, keamanan, dan pengalaman pengguna yang kaya (Rich UI).

```plantuml
@startuml
top to bottom direction

package "Client Layer" {
    agent Browser as "Web Browser (Chrome/Firefox)"
    agent Mobile as "Mobile Device"
    agent To as "Tools: Postman / Curl"
}

package "Presentation Layer (Frontend)" {
    component React as "React Application (Vite)"
    component Router as "React Router"
    
    package "Components" {
        component MovieCard as "Rich Movie Card (Glassmorphism)"
        component Modal as "Movie Detail Modal"
        component Search as "Search Bar"
    }
}

package "Business Logic Layer (Backend)" {
    component Express as "Node.js + Express Server"
    
    package "Security Middlewares" {
        component CORS as "CORS (IPv6/IPv4 Handling)"
        component AuthMW as "JWT Auth"
        component APIKeyMW as "API Key Validator (Hashed)"
        component RateLimit as "Rate Limiter"
    }
    
    package "Controllers" {
        component AuthCtrl as "Auth Controller"
        component TitlesCtrl as "Titles Controller"
    }
}

package "Data Access Layer" {
    database MySQL as "MySQL Database"
    
    package "Tables" {
        entity Users as "users table"
        entity Keys as "api_keys table"
        entity Titles as "titles table (Rich Data)"
    }
}

Browser --> React
React --> Express
To --> Express

Express --> CORS
CORS --> AuthMW
AuthMW --> APIKeyMW
APIKeyMW --> TitlesCtrl

TitlesCtrl --> MySQL
Titles --> TitlesCtrl : "Rich Data: Poster, Genre, Rating"
TitlesCtrl --> React : "JSON Response"
@enduml
```

---

## 🎯 3-Tier Architecture Detail

Berikut adalah visualisasi pembagian layer dalam arsitektur 3-Tier:

```plantuml
@startuml
package "Tier 1: Presentation Layer" #e0e7ff {
    component Frontend as "🖥️ React.js Frontend"
}

package "Tier 2: Business Logic Layer" #dcfce7 {
    component Backend as "⚙️ Express.js Server"
}

package "Tier 3: Data Access Layer" #ffedd5 {
    database Database as "🗄️ MySQL Database"
}

Frontend <--> Backend : "REST API / JSON"
Backend <--> Database : "SQL Query"
@enduml
```


### 1. Presentation Layer (Frontend)
*   **Tech Stack**: React 18, Vite, Vanilla CSS (Glassmorphism).
*   **Fitur Utama**:
    *   **Rich Movie Display**: Menampilkan Poster HD, Rating IMDB, dan Genre.
    *   **Interactive Modal**: Detail film lengkap (Sinopsis, Cast, Director) dalam popup.
    *   **Smart Fallback**: Sistem otomatis mengganti gambar yang rusak dengan placeholder.
    *   **Security Integration**: Menggunakan header `referrerPolicy="no-referrer"` untuk bypass hotlink protection.

### 2. Business Logic Layer (Backend)
*   **Tech Stack**: Node.js v22, Express.js.
*   **Fitur Utama**:
    *   **RESTful API**: Endpoint terstruktur untuk Auth dan Data Film.
    *   **Keamanan IPv6**: Konfigurasi khusus untuk menangani resolusi `localhost` pada Node modern.
    *   **API Key Hashing**: Key user di-hash (seperti password) sebelum disimpan.
    *   **Rate Limiting**: Membatasi request untuk mencegah abuse.

### 3. Data Access Layer (Database)
*   **Tech Stack**: MySQL 8.0.
*   **Schema Utama**: Tabel `titles` yang telah dimigrasi dari dataset IMDB Top 1000.
*   **Kapasitas**: 1015 Film (Termasuk 15 Blockbuster 2019-2024).

---

##  API Endpoints Documentation

### 1. Movie Data (`/api/titles`)

Endpoint ini mendukung pencarian fleksibel dengan data yang sangat lengkap.

*   **URL**: `/api/titles`
*   **Method**: `GET`
*   **Headers**: `x-api-key: [YOUR_API_KEY]`

#### **Query Parameters:**

| Parameter | Type   | Description | Example |
| :--- | :--- | :--- | :--- |
| `title`   | String | (Optional) Mencari judul film (partial match). | `Batman`, `Dune` |
| `year`    | Number | (Optional) Filter berdasarkan tahun rilis. | `2023` |

#### **Success Response (200 OK):**

```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "item_id": 1001,
      "title": "Oppenheimer",
      "released_year": "2023",
      "certificate": "R",
      "runtime": "180 min",
      "genre": "Biography, Drama, History",
      "imdb_rating": 8.4,
      "overview": "The story of American scientist J. Robert Oppenheimer...",
      "director": "Christopher Nolan",
      "stars": "Cillian Murphy, Emily Blunt, Matt Damon",
      "poster_url": "https://m.media-amazon.com/images/M/MV5BMDB..._V1_.jpg",
      "gross": "326,000,000"
    }
  ],
  "usage": {
    "limit": 50,
    "remaining": 42
  }
}
```

---

## 📊 Database Schema (Rich Data Update)

Struktur tabel `titles` yang telah diperbarui untuk mendukung data IMDB:

```plantuml
@startuml
entity titles {
    * item_id : int <<PK>>
    --
    title : varchar
    released_year : varchar
    certificate : varchar
    runtime : varchar
    genre : text
    imdb_rating : float
    overview : text
    director : varchar
    stars : text
    poster_url : text
    gross : varchar
    created_at : timestamp
}

entity users {
    * id : int <<PK>>
    --
    email : varchar
    password_hash : varchar
    role : enum
}

entity api_keys {
    * id : int <<PK>>
    --
    user_id : int <<FK>>
    api_key_hash : varchar
    daily_limit : int
}

users "1" -- "many" api_keys : has
@enduml
```

---

© 2024 Movie List API Architecture
