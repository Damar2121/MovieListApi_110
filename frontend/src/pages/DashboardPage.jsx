// Dashboard Page - API Key Management
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/apiService';
import Navbar from '../components/Navbar';

const DashboardPage = () => {
    const { user } = useAuth();
    const [apiKeys, setApiKeys] = useState([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [newKey, setNewKey] = useState(null); // Store newly generated key temporarily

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
                setNewKey(response.data.api_key); // Show the key to user
                loadApiKeys();
            }
        } catch (error) {
            alert('Gagal membuat API key: ' + error.response?.data?.message);
        } finally {
            setGenerating(false);
        }
    };

    const handleRevoke = async (keyId) => {
        if (!window.confirm('Yakin ingin menghapus API Key ini? Tindakan ini tidak bisa dibatalkan.')) {
            return;
        }

        try {
            await apiService.revokeMyApiKey(keyId);
            loadApiKeys(); // Reload list
        } catch (error) {
            console.error('Error revoking key:', error);
            alert('Gagal menghapus key: ' + (error.response?.data?.message || 'Error'));
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="dashboard-header">
                    <h1>Dashboard</h1>
                    <p>Selamat datang, {user?.username}! 👋</p>
                </div>

                {/* New Key Modal/Alert Area */}
                {newKey && (
                    <div className="alert-warning" style={{ background: 'var(--bg-card)', border: '1px solid var(--accent-success)' }}>
                        <h3 style={{ color: 'var(--accent-success)', marginBottom: '0.5rem' }}>🎉 API Key Created!</h3>
                        <p style={{ marginBottom: '1rem' }}>Please copy your API key now. You won't be able to see it again.</p>

                        <div className="key-value-row">
                            <code style={{ color: 'var(--accent-success)', fontSize: '1.2rem', fontFamily: 'monospace', fontWeight: 'bold' }}>{newKey}</code>
                            <button onClick={() => copyToClipboard(newKey)} className="btn-copy">
                                📋 Copy
                            </button>
                        </div>

                        <button
                            onClick={() => setNewKey(null)}
                            className="btn-primary"
                            style={{ padding: '0.5rem 1rem', marginTop: '1rem', width: 'auto' }}
                        >
                            I have saved it
                        </button>
                    </div>
                )}

                <div className="api-keys-section">
                    <div className="section-header">
                        <h2>🔑 API Keys Saya</h2>
                        <button
                            onClick={handleGenerateKey}
                            disabled={generating}
                            className="btn-primary"
                            style={{ width: 'auto' }}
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
                                        {/* Mask the key if it's long, or show placeholder if we stop returning full key */}
                                        <code>{key.api_key.includes('.') ? key.api_key.split('.')[0] + '...' : '••••••••••••••••'}</code>
                                    </div>

                                    <div className="key-info">
                                        <p>Daily Limit: <strong>{key.daily_limit} requests</strong></p>
                                    </div>

                                    {key.status === 'active' && (
                                        <button
                                            onClick={() => handleRevoke(key.id)}
                                            className="btn-danger-sm"
                                            style={{
                                                marginTop: '0.75rem',
                                                width: '100%',
                                                padding: '0.5rem',
                                                background: 'rgba(239, 68, 68, 0.1)',
                                                color: '#ef4444',
                                                border: '1px solid #ef4444',
                                                borderRadius: '4px',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            Hapus / Revoke Key
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="info-section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3>📚 Documentation</h3>
                        <Link to="/docs" className="btn-secondary" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>View Full Docs</Link>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                        Use your API keys to access the endpoints. Read the full documentation for integration guides and examples.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
