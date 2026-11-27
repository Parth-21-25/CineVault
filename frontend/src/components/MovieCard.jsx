import { useAuth } from "../context/useAuth";
import { Link } from "react-router-dom";

// watched and onToggleWatched are optional, so the card still works
// anywhere it is used without them (the button is simply hidden)
export default function MovieCard({ movie, onDelete, watched = false, onToggleWatched }) {
    const { isAdmin } = useAuth();

    return (
        <div className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">
                    <Link to={`/movies/${movie.id}`} className="text-decoration-none text-reset">
                        {movie.title}
                    </Link>
                </h5>
                <h6 className="card-subtitle mb-2 text-muted">
                    {movie.releaseYear} {movie.director && `• ${movie.director}`}
                </h6>
                {movie.genre && <span className="badge bg-secondary align-self-start mb-2">{movie.genre}</span>}
                <p className="card-text small flex-grow-1">{movie.description}</p>

                {onToggleWatched && (
                    <button
                        className={`btn btn-sm w-100 mb-2 ${watched ? "btn-success" : "btn-outline-secondary"}`}
                        onClick={() => onToggleWatched(movie)}
                    >
                        {watched ? "✓ Watched" : "Mark as watched"}
                    </button>
                )}

                <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-bold">⭐ {movie.rating ?? "N/A"}</span>
                    {isAdmin && (
                        <div className="d-flex gap-2">
                            <Link className="btn btn-outline-primary btn-sm" to={`/movies/${movie.id}/edit`}>
                                Edit
                            </Link>
                            <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(movie)}>
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}