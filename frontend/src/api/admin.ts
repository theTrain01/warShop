import { api } from "./client";
import type { Order } from "./orders";
import type { Product } from "../types/product";

export interface OrderStats {
  new: number;
  total: number;
  paid: number;
  shipped: number;
  done: number;
}

export type OrderStatus = "new" | "paid" | "shipped" | "done" | "cancelled";

export interface ProductInput {
  name: string;
  price: number;
  category: "clothing" | "shoes";
  color: string;
  images: string[];
  sizes: { label: string; available: boolean }[];
  descriptionRu: string;
  descriptionEn: string;
  specs: {
    labelRu: string;
    labelEn: string;
    valueRu: string;
    valueEn: string;
  }[];
}

export const adminApi = {
  orders: (params?: { status?: OrderStatus }) => {
    const q = params?.status ? `?status=${params.status}` : "";
    return api.get<Order[]>(`/admin/orders${q}`);
  },
  stats: () => api.get<OrderStats>("/admin/orders/stats"),
  updateStatus: (id: number, status: OrderStatus) =>
    api.patch<{ status: string }>(`/admin/orders/${id}/status`, { status }),

  createProduct: (data: ProductInput) =>
    api.post<{ id: number }>("/admin/products", data),

  updateProduct: (id: number, data: ProductInput) =>
    api.put<{ id: number }>(`/admin/products/${id}`, data),

  deleteProduct: (id: number) =>
    api.delete<{ status: string }>(`/admin/products/${id}`),
};