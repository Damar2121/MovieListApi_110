// API Service - handle semua komunikasi dengan backend
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor untuk menambahkan JWT token otomatis
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

const apiService = {
    // ===== AUTH ENDPOINTS =====
    register: async (username, email, password) => {
        const response = await api.post('/auth/register', { username, email, password });
        return response.data;
    },

    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },

    generateApiKey: async () => {
        const response = await api.post('/auth/generate-key');
        return response.data;
    },

    getMyApiKeys: async () => {
        const response = await api.get('/auth/my-keys');
        return response.data;
    },

    revokeMyApiKey: async (apiKeyId) => {
        const response = await api.delete(`/auth/keys/${apiKeyId}`);
        return response.data;
    },

    // ===== MOVIE/TITLES ENDPOINTS =====
    searchMovies: async (params, apiKey) => {
        const response = await api.get('/titles', {
            params,
            headers: {
                'x-api-key': apiKey
            }
        });
        return response.data;
    },

    // ===== ADMIN ENDPOINTS =====
    getAllUsers: async () => {
        const response = await api.get('/admin/users');
        return response.data;
    },

    getUsageStats: async () => {
        const response = await api.get('/admin/usage-stats');
        return response.data;
    },

    getUserApiUsage: async (apiKeyId) => {
        const response = await api.get(`/admin/usage/${apiKeyId}`);
        return response.data;
    },

    revokeApiKey: async (apiKeyId) => {
        const response = await api.delete(`/admin/keys/${apiKeyId}`);
        return response.data;
    }
};

export default apiService;
