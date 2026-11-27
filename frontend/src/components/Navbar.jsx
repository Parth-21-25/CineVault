import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3 mb-4">
      <Link className="navbar-brand d-flex flex-column lh-1" to="/">
        <span className="fw-bold brand-name">🎬 CineVault</span>
        <small className="brand-tagline d-none d-sm-block">
          A collection of movies in one place
        </small>
      </Link>
      <div className="d-flex align-items-center gap-2">
        {isAuthenticated ? (
          <>
            {isAdmin && (
              <Link className="btn btn-outline-light btn-sm" to="/movies/add">Add Movie</Link>
            )}
            <span className="text-light small">{user.email}</span>
            <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link className="btn btn-outline-light btn-sm" to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}