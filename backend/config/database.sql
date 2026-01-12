-- Database Schema untuk Movie List API
-- Buat database terlebih dahulu, lalu jalankan script ini

CREATE DATABASE IF NOT EXISTS movie_api_db;
USE movie_api_db;

-- Table untuk menyimpan data user
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- hashed dengan bcrypt
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_username (username)
);

-- Table untuk menyimpan API keys
CREATE TABLE IF NOT EXISTS api_keys (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    api_key VARCHAR(255) NOT NULL UNIQUE, -- Hashed format
    status ENUM('active', 'inactive') DEFAULT 'active',
    daily_limit INT DEFAULT 50,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_api_key (api_key),
    INDEX idx_user_id (user_id)
);

-- Table untuk menyimpan data movie titles
CREATE TABLE IF NOT EXISTS titles (
    item_id INT PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    INDEX idx_title (title)
);

-- Table untuk logging penggunaan API
CREATE TABLE IF NOT EXISTS api_usage (
    id INT AUTO_INCREMENT PRIMARY KEY,
    api_key_id INT NOT NULL,
    endpoint VARCHAR(255) NOT NULL,
    request_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address VARCHAR(45),
    FOREIGN KEY (api_key_id) REFERENCES api_keys(id) ON DELETE CASCADE,
    INDEX idx_api_key_id (api_key_id),
    INDEX idx_request_time (request_time),
    INDEX idx_endpoint (endpoint)
);
