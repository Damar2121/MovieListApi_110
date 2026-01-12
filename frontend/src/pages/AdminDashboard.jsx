// Admin Dashboard Page
import { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('users'); // 'users' or 'stats'

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [usersResponse, statsResponse] = await Promise.all([
                apiService.getAllUsers(),
                apiService.getUsageStats()
            ]);

            setUsers(usersResponse.data);
            setStats(statsResponse.data);
        } catch (error) {
            console.error('Error loading admin data:', error);
            alert('Gagal memuat data: ' + error.response?.data?.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRevokeKey = async (keyId) => {
        if (!window.confirm('Yakin ingin menonaktifkan API Key ini? User tidak akan bisa menggunakannya lagi.')) {
            return;
        }

        try {
            await apiService.revokeApiKey(keyId);
            alert('API Key berhasil dinonaktifkan');
            loadData(); // Reload data
        } catch (error) {
            console.error('Error revoking key:', error);
            alert('Gagal revoke key: ' + (error.response?.data?.message || 'Error'));
        }
    };

    if (loading) {
        return (
            <div>
                <Navbar />
                <div className="container">
                    <p>Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div>
            <Navbar />
            <div className="container">
                <h1>👨‍💼 Admin Dashboard</h1>

                <div className="stats-cards">
                    <div className="stat-card">
                        <h3>Total Requests</h3>
                        <p className="stat-number">{stats?.totalRequests || 0}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Requests Today</h3>
                        <p className="stat-number">{stats?.requestsToday || 0}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Total Users</h3>
                        <p className="stat-number">{users.length}</p>
                    </div>
                </div>

                <div className="tabs">
                    <button
                        className={activeTab === 'users' ? 'tab active' : 'tab'}
                        onClick={() => setActiveTab('users')}
                    >
                        Users & API Keys
                    </button>
                    <button
                        className={activeTab === 'stats' ? 'tab active' : 'tab'}
                        onClick={() => setActiveTab('stats')}
                    >
                        API Usage Statistics
                    </button>
                </div>

                {activeTab === 'users' && (
                    <div className="users-section">
                        <h2>Users & API Keys</h2>
                        <div className="table-container">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Username</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>API Keys</th>
                                        <th>Registered</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(user => (
                                        <tr key={user.id}>
                                            <td>{user.id}</td>
                                            <td>{user.username}</td>
                                            <td>{user.email}</td>
                                            <td>
                                                <span className={`role-badge ${user.role}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td>
                                                {user.api_keys.length > 0 ? (
                                                    <details>
                                                        <summary>{user.api_keys.length} key(s)</summary>
                                                        <ul className="api-keys-list">
                                                            {user.api_keys.map(key => (
                                                                <li key={key.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                                    <div>
                                                                        <code style={{ marginRight: '1rem' }}>{key.api_key}</code>
                                                                        <span className={`status-badge ${key.status}`}>
                                                                            {key.status}
                                                                        </span>
                                                                    </div>
                                                                    {key.status === 'active' && (
                                                                        <button
                                                                            onClick={() => handleRevokeKey(key.id)}
                                                                            className="btn-danger-sm"
                                                                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', marginLeft: '1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                                                        >
                                                                            Revoke
                                                                        </button>
                                                                    )}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </details>
                                                ) : (
                                                    <span className="text-muted">No keys</span>
                                                )}
                                            </td>
                                            <td>{new Date(user.created_at).toLocaleDateString('id-ID')}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'stats' && (
                    <div className="stats-section">
                        <h2>API Usage Statistics</h2>

                        <div className="stats-grid">
                            <div className="stats-card">
                                <h3>Top Endpoints</h3>
                                {stats?.topEndpoints && stats.topEndpoints.length > 0 ? (
                                    <table className="simple-table">
                                        <thead>
                                            <tr>
                                                <th>Endpoint</th>
                                                <th>Count</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {stats.topEndpoints.map((endpoint, idx) => (
                                                <tr key={idx}>
                                                    <td><code>{endpoint.endpoint}</code></td>
                                                    <td><strong>{endpoint.count}</strong></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <p>No data yet</p>
                                )}
                            </div>

                            <div className="stats-card">
                                <h3>Recent Activity</h3>
                                {stats?.recentActivity && stats.recentActivity.length > 0 ? (
                                    <div className="activity-list">
                                        {stats.recentActivity.slice(0, 10).map((activity, idx) => (
                                            <div key={idx} className="activity-item">
                                                <div>
                                                    <strong>{activity.username}</strong>
                                                    <span className="endpoint-tag">{activity.endpoint}</span>
                                                </div>
                                                <small>
                                                    {new Date(activity.request_time).toLocaleString('id-ID')}
                                                </small>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p>No activity yet</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
