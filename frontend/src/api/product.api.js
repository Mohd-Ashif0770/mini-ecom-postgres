import api from "../lib/api";

export const getAllProducts = async () =>
  await api.get("/product");

export const createProductApi = async (data) =>
  await api.post("/product", data);

export const updateProductApi = async (id, data) =>
  await api.put(`/product/${id}`, data);

export const deleteProductApi = async (id) =>
  await api.delete(`/product/${id}`);