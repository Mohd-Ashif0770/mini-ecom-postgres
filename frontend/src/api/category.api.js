import api from "../lib/api";

export const getCategoriesApi = async () =>
  await api.get("/category");

