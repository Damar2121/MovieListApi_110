// Dashboard Page - API Key Management
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/apiService';
import Navbar from '../components/Navbar';

const DashboardPage = () => {
    const { user } = useAuth();
    const [apiKeys, setApiKeys] = useState([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [copiedKey, setCopiedKey] = useState(null);

    useEffect(() => {
        loadApiKeys();
    }, []);

    const loadApiKeys = async () => {
        try {
            const response = await apiService.getMyApiKeys();
            setApiKeys(response.data);
        } catch (error) {
            console.error('Error loading API keys:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleGenerateKey = async () => {
        setGenerating(true);
        try {
            const response = await apiService.generateApiKey();
            if (response.success) {
                alert('API Key berhasil dibuat!');
                loadApiKeys();
            }
        } catch (error) {
            alert('Gagal membuat API key: ' + error.response?.data?.message);
        } finally {
            setGenerating(false);
        }
    };

    const copyToClipboard = (key) => {
        navigator.clipboard.writeText(key);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
    };

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="dashboard-header">
                    <h1>Dashboard</h1>
                    <p>Selamat datang, {user?.username}! 👋</p>
                </div>

                <div className="api-keys-section">
                    <div className="section-header">
                        <h2>🔑 API Keys Saya</h2>
                        <button
                            onClick={handleGenerateKey}
                            disabled={generating}
                            className="btn-primary"
                        >
                            {generating ? 'Generating...' : '+ Generate New Key'}
                        </button>
                    </div>

                    {loading ? (
                        <p>Loading...</p>
                    ) : apiKeys.length === 0 ? (
                        <div className="empty-state">
                            <p>Anda belum memiliki API key.</p>
                            <p>Klik tombol "Generate New Key" untuk membuat API key pertama Anda.</p>
                        </div>
                    ) : (
                        <div className="api-keys-grid">
                            {apiKeys.map((key) => (
                                <div key={key.id} className="api-key-card">
                                    <div className="key-header">
                                        <span className={`status-badge ${key.status}`}>
                                            {key.status}
                                        </span>
                                        <span className="key-date">
                                            {new Date(key.created_at).toLocaleDateString('id-ID')}
                                        </span>
                                    </div>

                                    <div className="key-value">
                                        <code>{key.api_key}</code>
                                        <button
                                            onClick={() => copyToClipboard(key.api_key)}
                                            className="btn-copy"
                                            title="Copy to clipboard"
                                        >
                                            {copiedKey === key.api_key ? '✓' : '📋'}
                                        </button>
                                    </div>

                                    <div className="key-info">
                                        <p>Daily Limit: <strong>{key.daily_limit} requests</strong></p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="info-section">
                    <h3>💡 Cara Menggunakan API Key</h3>
                    <ol>
                        <li>Copy salah satu API key di atas</li>
                        <li>Sertakan API key di header request dengan nama <code>x-api-key</code></li>
                        <li>Maksimal 50 requests per hari untuk setiap API key</li>
                    </ol>

                    <div className="code-example">
                        <p><strong>Contoh cURL:</strong></p>
                        <pre>
                            {`curl -H "x-api-key: YOUR_API_KEY" \\
  http://localhost:5000/api/titles?title=Star`}
                        </pre>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
