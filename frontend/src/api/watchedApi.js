import api from "./axiosClient";

// Ids of the movies the logged-in user has marked as watched
export const getWatchedIds = () => api.get("/api/watched");
export const markWatched = (movieId) => api.post(`/api/watched/${movieId}`);
export const unmarkWatched = (movieId) => api.delete(`/api/watched/${movieId}`);