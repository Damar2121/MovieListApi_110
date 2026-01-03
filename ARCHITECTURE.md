# 📐 Dokumentasi Arsitektur Sistem - Movie List API

## 🏗️ General Architecture Overview

Sistem Movie List API menggunakan arsitektur **3-Tier** dengan pemisahan jelas antara Presentation Layer, Business Logic Layer, dan Data Access Layer.

```mermaid
graph TB
    subgraph "Client Layer"
        Browser[Web Browser]
        Mobile[Mobile Device]
        API_Client[API Client / Postman]
    end

    subgraph "Presentation Layer - Frontend"
        React[React Application]
        Router[React Router]
        AuthContext[Authentication Context]
        APIService[API Service Layer]
    end

    subgraph "Application Layer - Backend"
        Express[Express.js Server]
        
        subgraph "Middleware"
            CORS[CORS Middleware]
            AuthMW[JWT Authentication]
            APIKeyMW[API Key Validator]
            RateLimit[Rate Limiter]
        end
        
        subgraph "Controllers"
            AuthCtrl[Auth Controller]
            TitlesCtrl[Titles Controller]
            AdminCtrl[Admin Controller]
        end
        
        subgraph "Models"
            UserModel[User Model]
            APIKeyModel[API Key Model]
            TitlesModel[Titles Model]
            UsageModel[API Usage Model]
        end
    end

    subgraph "Data Layer"
        MySQL[(MySQL Database)]
        CSV[Movie CSV Dataset]
    end

    Browser --> React
    Mobile --> React
    API_Client --> Express
    
    React --> APIService
    APIService --> Express
    
    Express --> CORS
    CORS --> AuthMW
    AuthMW --> APIKeyMW
    APIKeyMW --> RateLimit
    
    RateLimit --> AuthCtrl
    RateLimit --> TitlesCtrl
    RateLimit --> AdminCtrl
    
    AuthCtrl --> UserModel
    AuthCtrl --> APIKeyModel
    TitlesCtrl --> TitlesModel
    TitlesCtrl --> UsageModel
    AdminCtrl --> UserModel
    AdminCtrl --> APIKeyModel
    AdminCtrl --> UsageModel
    
    UserModel --> MySQL
    APIKeyModel --> MySQL
    TitlesModel --> MySQL
    UsageModel --> MySQL
    
    CSV -.->|Seed Data| MySQL
```

---

## 🎯 3-Tier Architecture Diagram

```mermaid
graph LR
    subgraph "Tier 1: Presentation Layer"
        A1[Login Page]
        A2[Dashboard]
        A3[Movie Search]
        A4[Admin Panel]
    end
    
    subgraph "Tier 2: Business Logic Layer"
        B1[Authentication Service]
        B2[API Key Management]
        B3[Search Engine]
        B4[Rate Limiter]
        B5[Logging Service]
    end
    
    subgraph "Tier 3: Data Access Layer"
        C1[(users)]
        C2[(api_keys)]
        C3[(titles)]
        C4[(api_usage)]
    end
    
    A1 --> B1
    A2 --> B2
    A3 --> B3
    A4 --> B1
    A4 --> B5
    
    B1 --> C1
    B2 --> C2
    B3 --> C3
    B4 --> C4
    B5 --> C4
```

---

## 🔄 Request Flow Diagram

### Authentication Flow
```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Express
    participant AuthController
    participant UserModel
    participant Database
    
    User->>Frontend: Enter Email & Password
    Frontend->>Express: POST /api/auth/login
    Express->>AuthController: login(email, password)
    AuthController->>UserModel: findByEmail(email)
    UserModel->>Database: SELECT * FROM users
    Database-->>UserModel: User Data
    UserModel-->>AuthController: User Object
    AuthController->>AuthController: bcrypt.compare(password)
    AuthController->>AuthController: jwt.sign(userData)
    AuthController-->>Express: {token, user}
    Express-->>Frontend: 200 OK + JWT Token
    Frontend->>Frontend: localStorage.setItem('token')
    Frontend-->>User: Redirect to Dashboard
```

### API Key Flow (with Rate Limiting)
```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Express
    participant APIKeyMiddleware
    participant RateLimiter
    participant TitlesController
    participant Database
    
    User->>Frontend: Search "Toy Story"
    Frontend->>Express: GET /api/titles?title=Toy<br/>Header: x-api-key: xxx
    Express->>APIKeyMiddleware: validateApiKey()
    APIKeyMiddleware->>Database: SELECT * FROM api_keys
    Database-->>APIKeyMiddleware: API Key Valid ✓
    APIKeyMiddleware->>RateLimiter: checkRateLimit()
    RateLimiter->>Database: COUNT requests today
    Database-->>RateLimiter: 45 requests (< 50)
    RateLimiter->>RateLimiter: logUsage()
    RateLimiter->>TitlesController: searchMovies()
    TitlesController->>Database: SELECT * WHERE title LIKE '%Toy%'
    Database-->>TitlesController: Movie Results
    TitlesController-->>Express: {data, usage: {used:46, limit:50}}
    Express-->>Frontend: 200 OK + Movies
    Frontend-->>User: Display Results
```

---

## 📊 Database Schema

```mermaid
erDiagram
    users ||--o{ api_keys : has
    api_keys ||--o{ api_usage : generates
    
    users {
        int id PK
        varchar username UK
        varchar email UK
        varchar password
        enum role "user,admin"
        timestamp created_at
    }
    
    api_keys {
        int id PK
        int user_id FK
        varchar api_key UK "UUID"
        enum status "active,inactive"
        int daily_limit
        timestamp created_at
    }
    
    titles {
        int item_id PK
        varchar title
    }
    
    api_usage {
        int id PK
        int api_key_id FK
        varchar endpoint
        timestamp request_time
        varchar ip_address
    }
```

---

## 🛣️ REST API Endpoints Documentation

### **1. Authentication Endpoints**

#### 1.1 Register User
- **Endpoint:** `POST /api/auth/register`
- **Authentication:** None (Public)
- **Description:** Mendaftarkan user baru
- **Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response Success (201):**
```json
{
  "success": true,
  "message": "Registrasi berhasil",
  "data": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```
- **Response Error (400):**
```json
{
  "success": false,
  "message": "Email sudah terdaftar"
}
```

---

#### 1.2 Login User
- **Endpoint:** `POST /api/auth/login`
- **Authentication:** None (Public)
- **Description:** Login dan mendapatkan JWT token
- **Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response Success (200):**
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "john_doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```
- **Response Error (401):**
```json
{
  "success": false,
  "message": "Email atau password salah"
}
```

---

#### 1.3 Generate API Key
- **Endpoint:** `POST /api/auth/generate-key`
- **Authentication:** Bearer Token (JWT) Required
- **Headers:**
  - `Authorization: Bearer <JWT_TOKEN>`
- **Description:** Generate API key baru untuk user yang login
- **Request Body:** None
- **Response Success (201):**
```json
{
  "success": true,
  "message": "API key berhasil dibuat",
  "data": {
    "id": 1,
    "api_key": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    "status": "active",
    "daily_limit": 50
  }
}
```

---

#### 1.4 Get My API Keys
- **Endpoint:** `GET /api/auth/my-keys`
- **Authentication:** Bearer Token (JWT) Required
- **Headers:**
  - `Authorization: Bearer <JWT_TOKEN>`
- **Description:** Mendapatkan semua API keys milik user yang login
- **Response Success (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "api_key": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "status": "active",
      "daily_limit": 50,
      "created_at": "2024-01-03T10:30:00.000Z"
    }
  ]
}
```

---

### **2. Movie/Titles Endpoints**

#### 2.1 Search Movies
- **Endpoint:** `GET /api/titles`
- **Authentication:** API Key Required
- **Headers:**
  - `x-api-key: <YOUR_API_KEY>`
- **Description:** Mencari film berdasarkan judul dan/atau tahun
- **Query Parameters:**
  - `title` (optional): Search by movie title
  - `year` (optional): Filter by year
- **Rate Limit:** 50 requests per day per API key

**Example Requests:**

**a) Search by Title:**
```bash
GET /api/titles?title=Toy%20Story
Headers: x-api-key: f47ac10b-58cc-4372-a567-0e02b2c3d479
```

**b) Search by Year:**
```bash
GET /api/titles?year=1995
Headers: x-api-key: f47ac10b-58cc-4372-a567-0e02b2c3d479
```

**c) Search by Title and Year:**
```bash
GET /api/titles?title=Star&year=1977
Headers: x-api-key: f47ac10b-58cc-4372-a567-0e02b2c3d479
```

**d) Get All Movies (limited to 100):**
```bash
GET /api/titles
Headers: x-api-key: f47ac10b-58cc-4372-a567-0e02b2c3d479
```

- **Response Success (200):**
```json
{
  "success": true,
  "data": [
    {
      "item_id": 50,
      "title": "Star Wars (1977)"
    },
    {
      "item_id": 172,
      "title": "Empire Strikes Back, The (1980)"
    }
  ],
  "count": 2,
  "usage": {
    "limit": 50,
    "used": 5,
    "remaining": 45
  }
}
```

- **Response Error - Missing API Key (401):**
```json
{
  "success": false,
  "message": "API key tidak ditemukan. Sertakan x-api-key di header."
}
```

- **Response Error - Invalid API Key (401):**
```json
{
  "success": false,
  "message": "API key tidak valid atau sudah tidak aktif"
}
```

- **Response Error - Rate Limit Exceeded (429):**
```json
{
  "success": false,
  "message": "Rate limit exceeded. Maximum 50 requests per day.",
  "limit": 50,
  "used": 51
}
```

---

### **3. Admin Endpoints**

#### 3.1 Get All Users
- **Endpoint:** `GET /api/admin/users`
- **Authentication:** Bearer Token (JWT) Required + Admin Role
- **Headers:**
  - `Authorization: Bearer <ADMIN_JWT_TOKEN>`
- **Description:** Mendapatkan semua users beserta API keys mereka
- **Response Success (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "username": "admin",
      "email": "admin@movie.com",
      "role": "admin",
      "created_at": "2024-01-03T10:00:00.000Z",
      "api_keys": []
    },
    {
      "id": 2,
      "username": "john_doe",
      "email": "john@example.com",
      "role": "user",
      "created_at": "2024-01-03T10:30:00.000Z",
      "api_keys": [
        {
          "id": 1,
          "api_key": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
          "status": "active",
          "daily_limit": 50,
          "created_at": "2024-01-03T10:35:00.000Z"
        }
      ]
    }
  ],
  "count": 2
}
```

- **Response Error - Not Admin (403):**
```json
{
  "success": false,
  "message": "Access denied. Admin only."
}
```

---

#### 3.2 Get API Usage Statistics
- **Endpoint:** `GET /api/admin/usage-stats`
- **Authentication:** Bearer Token (JWT) Required + Admin Role
- **Headers:**
  - `Authorization: Bearer <ADMIN_JWT_TOKEN>`
- **Description:** Mendapatkan statistik penggunaan API secara keseluruhan
- **Response Success (200):**
```json
{
  "success": true,
  "data": {
    "totalRequests": 1234,
    "requestsToday": 89,
    "topEndpoints": [
      {
        "endpoint": "/api/titles?title=Star",
        "count": 45
      },
      {
        "endpoint": "/api/titles?year=1995",
        "count": 32
      }
    ],
    "recentActivity": [
      {
        "endpoint": "/api/titles",
        "request_time": "2024-01-03T14:30:00.000Z",
        "ip_address": "127.0.0.1",
        "api_key": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        "username": "john_doe"
      }
    ]
  }
}
```

---

#### 3.3 Get User API Usage
- **Endpoint:** `GET /api/admin/usage/:apiKeyId`
- **Authentication:** Bearer Token (JWT) Required + Admin Role
- **Headers:**
  - `Authorization: Bearer <ADMIN_JWT_TOKEN>`
- **Description:** Mendapatkan detail penggunaan untuk API key tertentu
- **URL Parameters:**
  - `apiKeyId`: ID dari API key
- **Example:**
```bash
GET /api/admin/usage/1
Headers: Authorization: Bearer <ADMIN_JWT_TOKEN>
```

- **Response Success (200):**
```json
{
  "success": true,
  "data": {
    "usage_history": [
      {
        "endpoint": "/api/titles?title=Toy",
        "request_time": "2024-01-03T14:30:00.000Z",
        "ip_address": "127.0.0.1"
      }
    ],
    "today_count": 5
  }
}
```

---

## 🔐 Authentication & Authorization

### JWT Token Authentication
- **Token Type:** Bearer Token
- **Expiration:** 24 hours
- **Header Format:** `Authorization: Bearer <token>`
- **Token Payload:**
```json
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "role": "user",
  "iat": 1704280800,
  "exp": 1704367200
}
```

### API Key Authentication
- **Header Name:** `x-api-key`
- **Format:** UUID v4 (e.g., `f47ac10b-58cc-4372-a567-0e02b2c3d479`)
- **Validation:** Checked against database
- **Rate Limiting:** 50 requests per day per key
- **Usage Logging:** All requests logged with timestamp and IP

---

## 🚦 Rate Limiting

- **Limit:** 50 requests per day per API key
- **Reset:** Daily at 00:00 (berdasarkan database timestamp)
- **Response Header:** Usage info included in response body
- **Exceeded Response:** HTTP 429 Too Many Requests

---

## 🛡️ Security Features

1. **Password Security**
   - Hashing: bcrypt dengan salt rounds 10
   - No plain text storage

2. **JWT Security**
   - Secret key dari environment variable
   - 24-hour expiration
   - Signed dengan HS256

3. **API Key Security**
   - UUID v4 generation (cryptographically random)
   - Database validation
   - Status tracking (active/inactive)

4. **SQL Injection Prevention**
   - Parameterized queries
   - mysql2 prepared statements

5. **CORS Protection**
   - Configured for specific origins
   - Header validation

---

## 📁 Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18 | UI Framework |
| | Vite | Build Tool & Dev Server |
| | React Router | Client-side Routing |
| | Axios | HTTP Client |
| **Backend** | Node.js | Runtime Environment |
| | Express.js | Web Framework |
| | JWT | Authentication |
| | bcryptjs | Password Hashing |
| | UUID | API Key Generation |
| **Database** | MySQL 8.0 | Relational Database |
| | mysql2 | Node.js MySQL Driver |
| **DevOps** | Nodemon | Auto-restart on changes |
| | dotenv | Environment Configuration |

---

## 📈 Performance Considerations

1. **Connection Pooling**
   - MySQL connection pool (10 connections)
   - Reuse connections for better performance

2. **Query Optimization**
   - Indexed columns (email, api_key, title)
   - LIMIT clause on large queries (max 100 results)

3. **Caching Strategy**
   - Frontend: React state management & Context API
   - Backend: MySQL query cache

4. **Rate Limiting**
   - Prevents API abuse
   - Protects database from overload

---

**Dokumentasi ini dapat digunakan untuk:**
- Laporan tugas akhir
- Presentasi proyek
- Developer onboarding
- API integration guide

© 2024 Movie List API - Full Stack Project
