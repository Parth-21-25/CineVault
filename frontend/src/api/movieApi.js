import api from "./axiosClient";

// Matches your controller: GET /api/movies?title=&genre=&status=
export const getMovies = ({ title, genre, status } = {}) => {
  const params = {};
  if (title) params.title = title;
  if (genre) params.genre = genre;
  if (status) params.status = status;
  return api.get("/api/movies", { params });
};

export const addMovie = (movie) => api.post("/api/movies/add", movie);
export const deleteMovie = (id) => api.delete(`/api/movies/delete/${id}`);
export const getMovieById = (id) => api.get(`/api/movies/${id}`);
export const updateMovie = (id, movie) => api.put(`/api/movies/edit/${id}`, movie);