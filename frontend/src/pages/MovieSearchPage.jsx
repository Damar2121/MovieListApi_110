// Movie Search Page
import { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import Navbar from '../components/Navbar';

const MovieSearchPage = () => {
    const [apiKeys, setApiKeys] = useState([]);
    const [selectedKey, setSelectedKey] = useState('');
    const [searchParams, setSearchParams] = useState({
        title: '',
        year: ''
    });
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [usageInfo, setUsageInfo] = useState(null);

    useEffect(() => {
        loadApiKeys();
    }, []);

    const loadApiKeys = async () => {
        try {
            const response = await apiService.getMyApiKeys();
            const activeKeys = response.data.filter(key => key.status === 'active');
            setApiKeys(activeKeys);
            if (activeKeys.length > 0) {
                setSelectedKey(activeKeys[0].api_key);
            }
        } catch (error) {
            console.error('Error loading API keys:', error);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();

        if (!selectedKey) {
            setError('Pilih API key terlebih dahulu');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const params = {};
            if (searchParams.title) params.title = searchParams.title;
            if (searchParams.year) params.year = searchParams.year;

            const response = await apiService.searchMovies(params, selectedKey);
            setMovies(response.data);
            setUsageInfo(response.usage);
        } catch (err) {
            setError(err.response?.data?.message || 'Terjadi kesalahan saat search');
            setMovies([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Navbar />
            <div className="container">
                <h1>🔍 Search Movies</h1>

                {apiKeys.length === 0 ? (
                    <div className="alert-warning">
                        <p>Anda belum memiliki API key aktif.</p>
                        <p>Silakan buat API key di <a href="/dashboard">Dashboard</a> terlebih dahulu.</p>
                    </div>
                ) : (
                    <>
                        <div className="search-section">
                            <form onSubmit={handleSearch} className="search-form">
                                <div className="form-group">
                                    <label>API Key</label>
                                    <select
                                        value={selectedKey}
                                        onChange={(e) => setSelectedKey(e.target.value)}
                                        required
                                    >
                                        {apiKeys.map(key => (
                                            <option key={key.id} value={key.api_key}>
                                                {key.api_key.substring(0, 20)}... (Limit: {key.daily_limit})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Judul Film</label>
                                        <input
                                            type="text"
                                            value={searchParams.title}
                                            onChange={(e) => setSearchParams({ ...searchParams, title: e.target.value })}
                                            placeholder="Contoh: Toy Story"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Tahun</label>
                                        <input
                                            type="text"
                                            value={searchParams.year}
                                            onChange={(e) => setSearchParams({ ...searchParams, year: e.target.value })}
                                            placeholder="Contoh: 1995"
                                        />
                                    </div>
                                </div>

                                <button type="submit" disabled={loading} className="btn-primary">
                                    {loading ? 'Searching...' : 'Search'}
                                </button>
                            </form>

                            {usageInfo && (
                                <div className="usage-info">
                                    <p>
                                        <strong>API Usage:</strong> {usageInfo.used} / {usageInfo.limit}
                                        <span className="remaining"> ({usageInfo.remaining} remaining today)</span>
                                    </p>
                                </div>
                            )}
                        </div>

                        {error && <div className="error-message">{error}</div>}

                        <div className="results-section">
                            {loading ? (
                                <p>Loading...</p>
                            ) : movies.length > 0 ? (
                                <>
                                    <h2>Hasil Pencarian ({movies.length} movies)</h2>
                                    <div className="movies-grid">
                                        {movies.map((movie) => (
                                            <div key={movie.item_id} className="movie-card">
                                                <div className="movie-id">#{movie.item_id}</div>
                                                <h3>{movie.title}</h3>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : searchParams.title || searchParams.year ? (
                                <p className="no-results">Tidak ada hasil ditemukan</p>
                            ) : null}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default MovieSearchPage;
