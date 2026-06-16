import api from "../lib/api";

export const registerUser = async (data) =>
  await api.post("/auth/register", data);

export const loginUser = async (data) => await api.post("/auth/login", data);

export const getUserProfile = async () => await api.get("/auth/profile");

export const logoutUser = async () => await api.post("/auth/logout");
