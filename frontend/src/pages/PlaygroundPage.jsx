import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const PlaygroundPage = () => {
    const { user } = useAuth();
    const [method, setMethod] = useState('GET');
    const [endpoint, setEndpoint] = useState('/api/titles');
    const [apiKey, setApiKey] = useState('');
    const [queryParams, setQueryParams] = useState({ title: 'Inception', year: '' });
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSendRequest = async () => {
        setLoading(true);
        setError(null);
        setResponse(null);

        try {
            // Build URL
            let url = `http://localhost:5000${endpoint}`;
            const params = new URLSearchParams();
            if (queryParams.title) params.append('title', queryParams.title);
            if (queryParams.year) params.append('year', queryParams.year);

            if (params.toString()) {
                url += `?${params.toString()}`;
            }

            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': apiKey
                }
            });

            const data = await res.json();
            setResponse(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="playground-page">
            <Navbar />
            <div className="container">
                <div className="header center" style={{ margin: '3rem 0' }}>
                    <h1>API Playground</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Test the API endpoints interactively.</p>
                </div>

                <div className="playground-grid">
                    {/* Request Panel */}
                    <div className="playground-card">
                        <div className="section-header">
                            <h2>📡 Request</h2>
                        </div>

                        <div className="form-group">
                            <label>API Key (Required)</label>
                            <input
                                type="text"
                                placeholder="Paste your API Key here..."
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                            />
                            {!user && <small style={{ color: 'var(--text-muted)' }}>Login to generate a key</small>}
                        </div>

                        <div className="form-group">
                            <label>Endpoint</label>
                            <div className="endpoint-bar">
                                <select
                                    value={method}
                                    onChange={(e) => setMethod(e.target.value)}
                                    className="method-select"
                                >
                                    <option value="GET">GET</option>
                                    <option value="POST">POST</option>
                                </select>
                                <span style={{ color: 'rgba(255,255,255,0.2)' }}>|</span>
                                <input
                                    type="text"
                                    value={endpoint}
                                    readOnly
                                    className="endpoint-input"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Query Parameters</label>
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                <div className="param-row">
                                    <div className="param-label">title</div>
                                    <input
                                        type="text"
                                        className="param-input-clean"
                                        placeholder="e.g. Inception"
                                        value={queryParams.title}
                                        onChange={(e) => setQueryParams({ ...queryParams, title: e.target.value })}
                                    />
                                </div>
                                <div className="param-row">
                                    <div className="param-label">year</div>
                                    <input
                                        type="number"
                                        className="param-input-clean"
                                        placeholder="e.g. 2010"
                                        value={queryParams.year}
                                        onChange={(e) => setQueryParams({ ...queryParams, year: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            className="btn-primary"
                            onClick={handleSendRequest}
                            disabled={loading || !apiKey}
                            style={{ marginTop: 'auto' }}
                        >
                            {loading ? 'Sending...' : 'Send Request 🚀'}
                        </button>
                    </div>

                    {/* Response Panel */}
                    <div className="playground-card">
                        <div className="section-header">
                            <h2>📦 Response</h2>
                            {response && (
                                <span className={`status-badge ${response.success ? 'active' : 'inactive'}`}>
                                    {response.success ? '200 OK' : 'Error'}
                                </span>
                            )}
                        </div>

                        <div style={{ flex: 1, overflow: 'hidden' }}>
                            {response ? (
                                <pre className="response-pre">{JSON.stringify(response, null, 2)}</pre>
                            ) : error ? (
                                <div className="error-message">{error}</div>
                            ) : (
                                <div className="empty-state" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <p>// Response JSON will appear here...</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaygroundPage;
