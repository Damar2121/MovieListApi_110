# 📐 Dokumentasi Arsitektur Sistem - Movie List API

## 🏗️ General Architecture Overview

Sistem Movie List API menggunakan arsitektur **3-Tier** modern yang memisahkan Presentation Layer (Frontend), Business Logic Layer (Backend), dan Data Access Layer (Database). Sistem ini dirancang untuk skalabilitas, keamanan, dan pengalaman pengguna yang kaya (Rich UI).

```mermaid
graph TB
    subgraph "Client Layer"
        Browser["Web Browser (Chrome/Firefox)"]
        Mobile["Mobile Device"]
        To["Tools: Postman / Curl"]
    end

    subgraph "Presentation Layer (Frontend)"
        React["React Application (Vite)"]
        Router["React Router"]
        
        subgraph "Components"
            MovieCard["Rich Movie Card (Glassmorphism)"]
            Modal["Movie Detail Modal"]
            Search["Search Bar"]
        end
    end

    subgraph "Business Logic Layer (Backend)"
        Express["Node.js + Express Server"]
        
        subgraph "Security Middlewares"
            CORS["CORS (IPv6/IPv4 Handling)"]
            AuthMW["JWT Auth"]
            APIKeyMW["API Key Validator (Hashed)"]
            RateLimit["Rate Limiter"]
        end
        
        subgraph "Controllers"
            AuthCtrl["Auth Controller"]
            TitlesCtrl["Titles Controller"]
        end
    end

    subgraph "Data Access Layer"
        MySQL[("MySQL Database")]
        
        subgraph "Tables"
            Users["users table"]
            Keys["api_keys table"]
            Titles["titles table (Rich Data)"]
        end
    end

    %% Flows
    Browser --> React
    React --> Express
    To --> Express

    Express --> CORS
    CORS --> AuthMW
    AuthMW --> APIKeyMW
    APIKeyMW --> TitlesCtrl
    
    TitlesCtrl --> MySQL
    Titles -->|"Rich Data: Poster, Genre, Rating"| TitlesCtrl
    TitlesCtrl -->|"JSON Response"| React
```

---

## 🎯 3-Tier Architecture Detail

Berikut adalah visualisasi pembagian layer dalam arsitektur 3-Tier:

```mermaid
graph TD
    subgraph Tier1["Tier 1: Presentation Layer"]
        style Tier1 fill:#e0e7ff,stroke:#4338ca,stroke-width:2px
        Frontend["🖥️ React.js Frontend"]
    end
    
    subgraph Tier2["Tier 2: Business Logic Layer"]
        style Tier2 fill:#dcfce7,stroke:#15803d,stroke-width:2px
        Backend["⚙️ Express.js Server"]
    end
    
    subgraph Tier3["Tier 3: Data Access Layer"]
        style Tier3 fill:#ffedd5,stroke:#c2410c,stroke-width:2px
        Database[("🗄️ MySQL Database")]
    end

    Frontend <==>|"REST API / JSON"| Backend
    Backend <==>|"SQL Query"| Database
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

## � API Endpoints Documentation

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

```mermaid
classDiagram
    class titles {
        int item_id PK
        varchar title
        varchar released_year
        varchar certificate
        varchar runtime
        text genre
        float imdb_rating
        text overview
        varchar director
        text stars
        text poster_url
        varchar gross
        timestamp created_at
    }

    class users {
        int id PK
        varchar email
        varchar password_hash
        enum role
    }

    class api_keys {
        int id PK
        int user_id FK
        varchar api_key_hash
        int daily_limit
    }

    users "1" -- "many" api_keys : has
```

---

© 2024 Movie List API Architecture
