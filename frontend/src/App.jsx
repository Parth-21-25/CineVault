import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MoviesPage from "./pages/MoviesPage";
import AddMoviePage from "./pages/AddMoviePage";
import EditMoviePage from "./pages/EditMoviePage";
import MovieDetailsPage from "./pages/MovieDetailsPage";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={<ProtectedRoute><MoviesPage /></ProtectedRoute>}
        />
        <Route
          path="/movies/add"
          element={<ProtectedRoute adminOnly><AddMoviePage /></ProtectedRoute>}
        />
        <Route
          path="/movies/:id/edit"
          element={<ProtectedRoute adminOnly><EditMoviePage /></ProtectedRoute>}
        />
        <Route
          path="/movies/:id"
          element={<ProtectedRoute><MovieDetailsPage /></ProtectedRoute>}
        />
      </Routes>
    </>
  );
}