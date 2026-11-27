import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteMovie, getMovieById } from "../api/movieApi";
import { getWatchedIds, markWatched, unmarkWatched } from "../api/watchedApi";
import { useAuth } from "../context/useAuth";

export default function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [movie, setMovie] = useState(null);
  const [watched, setWatched] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getMovieById(id)
      .then((res) => {
        if (!cancelled) setMovie(res.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.response?.data?.message || "Could not load movie");
      });

    // Is this movie in the current user's watched list?
    getWatchedIds()
      .then((res) => {
        if (!cancelled) setWatched(res.data.includes(Number(id)));
      })
      .catch(() => {
        // If this fails, the movie just shows as unwatched
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleToggleWatched = async () => {
    try {
      if (watched) {
        await unmarkWatched(movie.id);
      } else {
        await markWatched(movie.id);
      }
      setWatched(!watched);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update watched status");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${movie.title}"?`)) return;
    try {
      await deleteMovie(movie.id);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete movie");
    }
  };

  if (error && !movie) {
    return (
      <div className="container">
        <div className="alert alert-danger">{error}</div>
        <Link to="/" className="btn btn-outline-secondary">Back to movies</Link>
      </div>
    );
  }

  if (!movie) {
    return <div className="text-center my-5"><div className="spinner-border" /></div>;
  }

  return (
    <div className="container" style={{ maxWidth: 800 }}>
      <Link to="/" className="btn btn-link px-0 mb-3">&larr; Back to movies</Link>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h2 className="mb-1">{movie.title}</h2>
              <p className="text-muted mb-3">
                {movie.releaseYear}
                {movie.director && ` • Directed by ${movie.director}`}
              </p>
            </div>
            <div className="fs-4 fw-bold">⭐ {movie.rating ?? "N/A"}</div>
          </div>

          <div className="mb-3">
            {movie.genre && <span className="badge bg-secondary me-2">{movie.genre}</span>}
            {watched && <span className="badge bg-success">Watched</span>}
          </div>

          <p>{movie.description || "No description available."}</p>

          <div className="d-flex flex-wrap gap-2 mt-4">
            <button
              className={`btn ${watched ? "btn-success" : "btn-outline-secondary"}`}
              onClick={handleToggleWatched}
            >
              {watched ? "✓ Watched" : "Mark as watched"}
            </button>
            {isAdmin && (
              <>
                <Link className="btn btn-primary" to={`/movies/${movie.id}/edit`}>Edit</Link>
                <button className="btn btn-outline-danger" onClick={handleDelete}>Delete</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
