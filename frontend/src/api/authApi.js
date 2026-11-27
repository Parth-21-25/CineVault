import api from "./axiosClient";

export const loginUser = (email, password) =>
  api.post("/api/auth/login", { email, password });

export const registerUser = (name, email, password) =>
  api.post("/api/auth/register", { name, email, password });