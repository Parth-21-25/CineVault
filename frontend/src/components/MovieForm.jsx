import { useState } from "react";

// "status" was removed: watched/unwatched is now tracked per user,
// so admins no longer set it when adding or editing a movie.
const emptyForm = {
  title: "",
  genre: "",
  releaseYear: "",
  rating: "",
  director: "",
  description: "",
};

export default function MovieForm({ initialValues, onSubmit, submitLabel }) {
  const [form, setForm] = useState({ ...emptyForm, ...initialValues });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        ...form,
        releaseYear: Number(form.releaseYear),
        rating: form.rating === "" || form.rating == null ? null : Number(form.rating),
      };
      // When editing, initialValues may still carry an old status value; don't send it
      delete payload.status;

      await onSubmit(payload);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="mb-3">
        <label className="form-label">Title</label>
        <input name="title" className="form-control"
          value={form.title} onChange={handleChange} required />
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Genre</label>
          <input name="genre" className="form-control"
            value={form.genre ?? ""} onChange={handleChange} />
        </div>
        <div className="col-md-3 mb-3">
          <label className="form-label">Year</label>
          <input name="releaseYear" type="number" className="form-control"
            value={form.releaseYear ?? ""} onChange={handleChange} required />
        </div>
        <div className="col-md-3 mb-3">
          <label className="form-label">Rating</label>
          <input name="rating" type="number" step="0.1" min="0" max="10"
            className="form-control" value={form.rating ?? ""} onChange={handleChange} />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Director</label>
        <input name="director" className="form-control"
          value={form.director ?? ""} onChange={handleChange} />
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea name="description" rows={3} className="form-control"
          value={form.description ?? ""} onChange={handleChange} />
      </div>

      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
