import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Navbar — top navigation with PitchMate branding.
 * Shows auth links for guests; user info + logout for authenticated users.
 */
const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <img src="/cricket-ball.svg" alt="PitchMate" className="brand-icon" />
          <span className="brand-text">
            Pitch<span className="brand-accent">Mate</span>
          </span>
        </Link>

        <div className="navbar-links">
          {isAuthenticated ? (
            <>
              <span className="navbar-user">
                {user?.firstName} {user?.lastName}
                <span className="role-badge">{user?.role}</span>
              </span>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
