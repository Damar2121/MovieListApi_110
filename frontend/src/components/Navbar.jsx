// Navbar Component
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    🎬 Movie List API
                </Link>

                <div className="nav-links">
                    <Link to="/docs">Docs</Link>
                    <Link to="/about">About</Link>

                    {user ? (
                        <>
                            <Link to="/dashboard">Dashboard</Link>
                            <Link to="/playground">Playground</Link>
                            <Link to="/search">Search</Link>
                            {isAdmin && <Link to="/admin">Admin</Link>}
                        </>
                    ) : (
                        <Link to="/playground">Playground</Link>
                    )}
                </div>

                <div className="nav-user">
                    {user ? (
                        <>
                            <span className="user-info">
                                👤 {user.username}
                                {isAdmin && <span className="admin-badge">Admin</span>}
                            </span>
                            <button onClick={handleLogout} className="btn-logout">
                                Logout
                            </button>
                        </>
                    ) : (
                        <div className="nav-links" style={{ gap: '1rem' }}>
                            <Link to="/login" style={{ color: 'var(--text-primary)' }}>Login</Link>
                            <Link to="/register" className="btn-primary" style={{ padding: '0.5rem 1rem', marginTop: 0 }}>Register</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
