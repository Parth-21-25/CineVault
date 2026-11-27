import { useNavigate } from "react-router-dom";
import { addMovie } from "../api/movieApi";
import MovieForm from "../components/MovieForm";

export default function AddMoviePage() {
  const navigate = useNavigate();

  const handleAdd = async (movie) => {
    await addMovie(movie);
    navigate("/");
  };

  return (
    <div className="container" style={{ maxWidth: 700 }}>
      <h3 className="mb-3">Add Movie</h3>
      <MovieForm onSubmit={handleAdd} submitLabel="Add Movie" />
    </div>
  );
}