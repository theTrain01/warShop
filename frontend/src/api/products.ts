import { api } from "./client";
import type { Product } from "../types/product";

export const productsApi = {
  list: () => api.get<Product[]>("/products"),
  get: (id: number) => api.get<Product>(`/products/${id}`),
};