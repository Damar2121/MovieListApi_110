// Movie Search Page
import { useState } from 'react';
import apiService from '../services/apiService';
import Navbar from '../components/Navbar';

const MovieSearchPage = () => {
    const [selectedKey, setSelectedKey] = useState('');
    const [searchParams, setSearchParams] = useState({
        title: '',
        year: ''
    });
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [usageInfo, setUsageInfo] = useState(null);

    const getHighResPoster = (url) => {
        // Remove specific cropping parameters to get the original/full image
        return url?.replace(/._V1_.*\.jpg$/i, "._V1_.jpg");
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

    // Helper untuk highlight text
    const highlightText = (text, highlight) => {
        if (!highlight) return text;

        const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
        return parts.map((part, i) =>
            part.toLowerCase() === highlight.toLowerCase() ?
                <span key={i} style={{ backgroundColor: 'var(--accent-warning)', color: '#000' }}>{part}</span> :
                part
        );
    };

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="hero-section">
                    <h1>✨ Discover Movies</h1>
                    <p className="hero-subtitle">Search millons of movies, TV shows, and more.</p>

                    <div className="search-section">
                        <form onSubmit={handleSearch} className="search-form">
                            <div className="form-group">
                                <label>API Key</label>
                                <input
                                    type="text"
                                    value={selectedKey}
                                    onChange={(e) => setSelectedKey(e.target.value)}
                                    placeholder="Paste your API Key here (e.g. 15.a4b5...)"
                                    required
                                    className="input-field"
                                />
                                <small style={{ color: 'var(--text-muted)', marginTop: '0.5rem', display: 'block' }}>
                                    Don't have a key? Generate one in the Dashboard.
                                </small>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Movie Title</label>
                                    <input
                                        type="text"
                                        value={searchParams.title}
                                        onChange={(e) => setSearchParams({ ...searchParams, title: e.target.value })}
                                        placeholder="e.g. Oppenheimer"
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Release Year</label>
                                    <input
                                        type="text"
                                        value={searchParams.year}
                                        onChange={(e) => setSearchParams({ ...searchParams, year: e.target.value })}
                                        placeholder="e.g. 2023"
                                    />
                                </div>
                            </div>

                            <button type="submit" disabled={loading} className="btn-primary">
                                {loading ? 'Searching...' : 'Search Movies'}
                            </button>
                        </form>

                        {usageInfo && (
                            <div className="usage-info">
                                <p>
                                    <strong>Daily Limit:</strong> {usageInfo.remaining} / {usageInfo.limit} requests remaining
                                </p>
                            </div>
                        )}
                    </div>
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
                                    <div
                                        key={movie.item_id}
                                        className="movie-card"
                                        onClick={() => setSelectedMovie(movie)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="movie-poster">
                                            <img
                                                src={movie.poster_url?.replace(/._V1_.*\.jpg$/i, "._V1_.jpg")}
                                                alt={movie.title}
                                                referrerPolicy="no-referrer"
                                                onError={(e) => {
                                                    if (e.target.src !== movie.poster_url) {
                                                        e.target.src = movie.poster_url;
                                                    } else {
                                                        e.target.onerror = null;
                                                        e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster';
                                                    }
                                                }}
                                                loading="lazy"
                                            />
                                            <div className="movie-badge">
                                                {movie.imdb_rating} ★
                                            </div>
                                        </div>
                                        <div className="movie-content">
                                            <h3>{highlightText(movie.title, searchParams.title)}</h3>
                                            <div className="movie-meta">
                                                <span>{movie.released_year}</span>
                                                <span>•</span>
                                                <span>{movie.runtime}</span>
                                            </div>
                                            <div className="movie-genre">
                                                {movie.genre ? movie.genre.split(',')[0] : 'N/A'}
                                            </div>
                                            <p className="movie-desc">
                                                {movie.overview || 'No description available for this movie.'}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Movie Detail Modal */}
                            {selectedMovie && (
                                <div className="modal-overlay" onClick={() => setSelectedMovie(null)}>
                                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                                        <button className="close-button" onClick={() => setSelectedMovie(null)}>×</button>
                                        <div className="modal-body">
                                            <div className="modal-poster">
                                                <img
                                                    src={selectedMovie.poster_url?.replace(/._V1_.*\.jpg$/i, "._V1_.jpg")}
                                                    alt={selectedMovie.title}
                                                    referrerPolicy="no-referrer"
                                                    onError={(e) => {
                                                        if (e.target.src !== selectedMovie.poster_url) {
                                                            e.target.src = selectedMovie.poster_url;
                                                        } else {
                                                            e.target.onerror = null;
                                                            e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster';
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <div className="modal-info">
                                                <div className="modal-header">
                                                    <h2 className="modal-title">{selectedMovie.title}</h2>
                                                    <div className="modal-meta-row">
                                                        <span className="meta-tag">{selectedMovie.certificate || 'N/A'}</span>
                                                        <span>{selectedMovie.released_year}</span>
                                                        <span>•</span>
                                                        <span>{selectedMovie.runtime}</span>
                                                        <div className="rating-box">
                                                            IMDB {selectedMovie.imdb_rating}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="plot-section">
                                                    <p>{selectedMovie.overview}</p>
                                                </div>

                                                <div className="detail-grid">
                                                    <div className="detail-item">
                                                        <h4>Genre</h4>
                                                        <div className="cast-list">
                                                            {selectedMovie.genre?.split(',').map(g => (
                                                                <span key={g} className="cast-chip">{g.trim()}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="detail-item">
                                                        <h4>Director</h4>
                                                        <p>{selectedMovie.director}</p>
                                                    </div>
                                                    <div className="detail-item">
                                                        <h4>Cast</h4>
                                                        <div className="cast-list">
                                                            {selectedMovie.stars?.split(',').map(star => (
                                                                <span key={star} className="cast-chip">{star.trim()}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="detail-item">
                                                        <h4>Box Office</h4>
                                                        <p>{selectedMovie.gross || 'N/A'}</p>
                                                        <small style={{ color: 'var(--text-muted)' }}>{selectedMovie.no_of_votes?.toLocaleString()} Votes</small>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : searchParams.title || searchParams.year ? (
                        <p className="no-results">Tidak ada hasil ditemukan</p>
                    ) : null}
                </div>
            </div>
        </div>
    );
};

export default MovieSearchPage;
