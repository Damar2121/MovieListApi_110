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
                <Link to="/dashboard" className="nav-logo">
                    🎬 Movie List API
                </Link>

                <div className="nav-links">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/search">Search Movies</Link>
                    {isAdmin && <Link to="/admin">Admin</Link>}
                </div>

                <div className="nav-user">
                    <span className="user-info">
                        👤 {user?.username}
                        {isAdmin && <span className="admin-badge">Admin</span>}
                    </span>
                    <button onClick={handleLogout} className="btn-logout">
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
