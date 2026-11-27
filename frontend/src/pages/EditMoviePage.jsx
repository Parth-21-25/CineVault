import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMovieById, updateMovie } from "../api/movieApi";
import MovieForm from "../components/MovieForm";

export default function EditMoviePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMovieById(id)
      .then((res) => setMovie(res.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load movie"));
  }, [id]);

  const handleUpdate = async (updated) => {
    await updateMovie(id, updated);
    navigate("/");
  };

  if (error) return <div className="container"><div className="alert alert-danger">{error}</div></div>;
  if (!movie) return <div className="text-center my-5"><div className="spinner-border" /></div>;

  return (
    <div className="container" style={{ maxWidth: 700 }}>
      <h3 className="mb-3">Edit Movie</h3>
      <MovieForm initialValues={movie} onSubmit={handleUpdate} submitLabel="Save Changes" />
    </div>
  );
}