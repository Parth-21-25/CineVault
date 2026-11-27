import { useEffect, useMemo, useState } from "react";
import { deleteMovie, getMovies } from "../api/movieApi";
import { getWatchedIds, markWatched, unmarkWatched } from "../api/watchedApi";
import MovieCard from "../components/MovieCard";

// IMPORTANT: these must match the values stored in your database exactly
const GENRES = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Romance", "Thriller"];

// Status is now per user, so it is filtered in the browser (not sent to the backend)
const STATUSES = [
  { label: "Watched", value: "watched" },
  { label: "Unwatched", value: "unwatched" },
];

const SORT_OPTIONS = [
  { label: "Default", value: "" },
  { label: "Title (A-Z)", value: "title,asc" },
  { label: "Title (Z-A)", value: "title,desc" },
  { label: "Rating (high to low)", value: "rating,desc" },
  { label: "Rating (low to high)", value: "rating,asc" },
  { label: "Newest first", value: "releaseYear,desc" },
  { label: "Oldest first", value: "releaseYear,asc" },
];

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [watchedIds, setWatchedIds] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load this user's watched movie ids once
  useEffect(() => {
    getWatchedIds()
      .then((res) => setWatchedIds(res.data))
      .catch(() => {
        // If this fails, every movie just shows as unwatched
      });
  }, []);

  // Fetch from the backend when title or genre changes
  useEffect(() => {
    let cancelled = false;

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getMovies({ title, genre });
        if (!cancelled) setMovies(res.data);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || "Could not load movies");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [title, genre]);

  // Watched/unwatched filter and sorting both happen in the browser
  const visibleMovies = useMemo(() => {
    let list = movies;

    if (status === "watched") {
      list = list.filter((m) => watchedIds.includes(m.id));
    } else if (status === "unwatched") {
      list = list.filter((m) => !watchedIds.includes(m.id));
    }

    if (!sort) return list;
    const [field, direction] = sort.split(",");
    const dir = direction === "desc" ? -1 : 1;
    return [...list].sort((a, b) => {
      const x = a[field];
      const y = b[field];
      if (x == null) return 1;
      if (y == null) return -1;
      return (typeof x === "string" ? x.localeCompare(y) : x - y) * dir;
    });
  }, [movies, watchedIds, status, sort]);

  const handleToggleWatched = async (movie) => {
    const isWatched = watchedIds.includes(movie.id);
    try {
      if (isWatched) {
        await unmarkWatched(movie.id);
        setWatchedIds((prev) => prev.filter((id) => id !== movie.id));
      } else {
        await markWatched(movie.id);
        setWatchedIds((prev) => [...prev, movie.id]);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Could not update watched status");
    }
  };

  const handleDelete = async (movie) => {
    if (!window.confirm(`Delete "${movie.title}"?`)) return;
    try {
      await deleteMovie(movie.id);
      setMovies((prev) => prev.filter((m) => m.id !== movie.id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete movie");
    }
  };

  const clearFilters = () => {
    setTitle("");
    setGenre("");
    setStatus("");
    setSort("");
  };

  return (
    <div className="container">
      <div className="row g-2 mb-4">
        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Search by title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="col-md-2">
          <select className="form-select" value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="">All genres</option>
            {GENRES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All status</option>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-outline-secondary w-100" onClick={clearFilters}>
            Clear
          </button>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="text-center my-5">
          <div className="spinner-border" role="status" />
        </div>
      ) : visibleMovies.length === 0 ? (
        <p className="text-center text-muted my-5">No movies found.</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {visibleMovies.map((movie) => (
            <div className="col" key={movie.id}>
              <MovieCard
                movie={movie}
                onDelete={handleDelete}
                watched={watchedIds.includes(movie.id)}
                onToggleWatched={handleToggleWatched}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}